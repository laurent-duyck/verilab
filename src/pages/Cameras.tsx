import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { Settings, X } from 'lucide-react'
import { CAMERAS, type CameraId } from '../store/seed'
import { useDemo } from '../store/demoStore'
import { useI18n } from '../i18n/I18nProvider'
import { PageTitle } from '../components/PageTitle'
import { shortDateLabel } from '../lib/time'
// Image découpée telle quelle dans la capture de l'app d'origine (boutons Play et photo inclus).
import cameraCard from '../assets/camera-card.webp'
// Images plein écran fournies pour les caméras « salon », « cuisine » et « jardin ». Salon : photo envoyée par
// Laurent le 2026-12-14, bandes noires recadrées, embarquée en SVG data URI (le connecteur GitHub ne pousse pas
// de binaires) ; l'ancienne image teintée camera-living-color.jpg n'est plus utilisée.
import livingImage from '../assets/camera-living-salon.svg'
import kitchenImage from '../assets/camera-kitchen.jpg'
import gardenImage from '../assets/camera-garden.jpg'
// Quatrième caméra, Arlo, miniature jardin avec vision extérieure recadrée de la capture de Laurent
// (icône d'agrandissement incluse dans l'image), embarquée en SVG data URI comme les autres illustrations.
import gardenExteriorImage from '../assets/camera-garden-exterior.svg'

/** Image plein écran de chaque caméra ; une caméra sans image n'ouvre pas d'écran (images à venir). */
const CAMERA_IMAGES: Partial<Record<CameraId, string>> = { living: livingImage, kitchen: kitchenImage, garden: gardenImage }

/** Latence simulée de la connexion à la caméra avant d'afficher l'image. */
const CONNECT_MS = 1600

/**
 * Caméras : une tuile par caméra. Toucher une tuile qui a une image affiche un chargement autour de l'icône
 * caméra (latence simulée), puis ouvre la vue plein écran.
 */
export function Cameras() {
  const { t } = useI18n()
  return (
    <div className="pb-[64px]">
      <PageTitle title={t.cameras.title} />
      <div className="pt-[7px]">
        {CAMERAS.map((id) => (
          <CameraCard key={id} id={id} />
        ))}
        <ExteriorCameraThumbnail />
      </div>
      <div className="fixed inset-x-0 bottom-[calc(59px+env(safe-area-inset-bottom)+10px)] z-10 mx-auto max-w-[600px] px-[7px]">
        <Link
          to="/cameras/galerie"
          className="flex h-[34px] items-center justify-center gap-[14px] rounded-full border border-[#c9c9c9] bg-card text-[15px] font-medium tracking-[0.1em] text-brand shadow-card active:bg-bg"
        >
          {t.cameras.gallery}
          <span className="flex h-[19px] w-[19px] items-center justify-center rounded-full bg-brand text-[11px] tracking-normal text-white">2</span>
        </Link>
      </div>
    </div>
  )
}

/**
 * Quatrième caméra, Arlo : miniature jardin avec vision extérieure, nettement plus petite que les tuiles
 * (environ demi-largeur, comme sur la capture de Laurent), après les tuiles et avant le bouton GALERIE.
 * Inerte : rien ne se passe quand on appuie dessus. Badge daté en démo relative (il y a 6 jours à 23:16,
 * même écart que sur sa capture), formaté en FR/NL par les mécanismes existants.
 */
function ExteriorCameraThumbnail() {
  const { t } = useI18n()
  const [now] = useState(Date.now)
  const at = (() => {
    const d = new Date(now)
    d.setDate(d.getDate() - 6)
    d.setHours(23, 16, 0, 0)
    return d.getTime()
  })()
  return (
    <section className="mx-[7px] mb-[7px] w-[calc(50%-10px)] overflow-hidden rounded-[7px] bg-card shadow-card">
      <img src={gardenExteriorImage} alt={t.cameras.exteriorName} draggable={false} className="block aspect-[430/254] w-full object-cover" />
      <div className="px-[10px] pt-[8px] pb-[10px]">
        <h2 className="text-[16px] font-medium text-ink">{t.cameras.exteriorName}</h2>
        <span className="mt-[5px] inline-flex h-[19px] items-center rounded-full bg-black px-[7px] text-[13px] tracking-[0.03em] text-white">
          {shortDateLabel(at, now, t.time)}
        </span>
      </div>
    </section>
  )
}

function CameraCard({ id }: { id: CameraId }) {
  const { t } = useI18n()
  const navigate = useNavigate()
  const name = t.cameras.names[id]
  const [loading, setLoading] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const { takePhoto } = useDemo()

  /** Ouvre la vue plein écran après la latence simulée ; avec `photo`, la prise est aussi notée dans l'Historique. */
  const open = (photo: boolean) => {
    if (loading) return
    setLoading(true)
    timer.current = setTimeout(() => {
      if (photo) takePhoto(id)
      navigate(`/cameras/${id}`)
    }, CONNECT_MS)
  }

  const preview = <img src={cameraCard} alt="" draggable={false} className="block aspect-[833/420] w-full" />
  return (
    <section className="mx-[7px] mb-[7px] overflow-hidden rounded-[7px] bg-card shadow-card">
      {CAMERA_IMAGES[id] ? (
        <div className="relative">
          <button type="button" onClick={() => open(false)} aria-label={t.cameras.open(name)} aria-busy={loading} className="block w-full">
            {preview}
          </button>
          {/* Anneau de chargement centré sur l'icône appareil photo de l'image (≈ 50 % / 83 % de la tuile). */}
          {loading && (
            <span
              aria-hidden
              className="pointer-events-none absolute top-[83%] left-1/2 aspect-square w-[15.5%] -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border-[3px] border-white/30 border-t-white"
            />
          )}
          {/* Zone tactile posée sur l'icône appareil photo de l'image : prend une photo (événement « Nouvelles photos »
              dans l'Historique) et l'affiche en plein écran, après le même chargement. */}
          <button
            type="button"
            onClick={() => open(true)}
            disabled={loading}
            aria-label={t.cameras.takePhoto(name)}
            className="absolute top-[83%] left-1/2 aspect-square w-[15.5%] -translate-x-1/2 -translate-y-1/2 rounded-full active:bg-white/20"
          />
        </div>
      ) : (
        preview
      )}
      <div className="flex h-[54px] items-center gap-[9px] pr-[16px] pl-[7px]">
        <h2 className="flex-1 text-[16px] font-medium text-ink">{name}</h2>
        <span className="flex h-[19px] items-center rounded-full bg-black px-[7px] text-[13px] tracking-[0.03em] text-white">{t.cameras.noMedia}</span>
        <Link to={`/cameras/${id}/parametres`} aria-label={t.cameras.settingsLabel(name)} className="p-[2px] text-ink">
          <Settings size={20} strokeWidth={1.6} />
        </Link>
      </div>
    </section>
  )
}

/** Vue plein écran d'une caméra : fond noir, image centrée. La croix ou un toucher n'importe où ramène aux caméras. */
export function CameraView() {
  const { t } = useI18n()
  const navigate = useNavigate()
  const id = useParams().id as CameraId
  const image = CAMERA_IMAGES[id]
  if (!image) return <Navigate to="/cameras" replace />
  const close = () => navigate('/cameras')
  return (
    <div onClick={close} className="fixed inset-0 z-40 mx-auto flex max-w-[600px] items-center justify-center bg-black">
      <img src={image} alt={t.cameras.names[id]} draggable={false} className="max-h-full max-w-full object-contain" />
      <button
        type="button"
        onClick={close}
        aria-label={t.cameras.close}
        className="absolute top-[calc(env(safe-area-inset-top)+12px)] left-[12px] p-[6px] text-white"
      >
        <X size={26} strokeWidth={1.8} />
      </button>
    </div>
  )
}
