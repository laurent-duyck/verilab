import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowDownUp, Bell, ChevronDown, Info, LockKeyhole, LockKeyholeOpen } from 'lucide-react'
import type { HomeTile } from '../store/seed'
import { useDemo } from '../store/demoStore'
import { useNow } from '../hooks/useNow'
import { dayTimeLabel, relativeLabel } from '../lib/time'
import { Card } from '../components/Card'
import worksImage from '../assets/features-works.jpg'
import { StatusCircle } from '../components/StatusCircle'
import { alarmVisual } from '../components/alarmVisual'
import { Broadcast, DoorIcon } from '../components/icons/Shields'
import { FireDrillPhone, SmokeDetector } from '../components/icons/Illustrations'
import { useI18n } from '../i18n/I18nProvider'
import { LanguageToggle } from '../components/LanguageToggle'

export function Home() {
  const now = useNow()
  const { homeLayout, renovation } = useDemo()
  /** Tuiles de l'Accueil ; leur ordre et leur visibilité viennent de l'écran « Réarranger ». */
  const tiles: Record<HomeTile, ReactNode> = {
    workWithVerisure: <WorkWithVerisureCard />,
    locks: <LocksCard now={now} />,
    fire: <FireCard />,
    climate: <ClimateCard now={now} />,
    guardian: <GuardianCard />,
    doorsWindows: <DoorsWindowsCard now={now} />,
  }
  const headerRef = useRef<HTMLDivElement>(null)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setCompact(!entry.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
      <CompactHeader visible={compact} />
      <AlarmHeader now={now} sentinelRef={headerRef} />
      {homeLayout.order
        .filter((tile) => !homeLayout.hidden.includes(tile))
        .map((tile) => (
          <div key={tile}>{tiles[tile]}</div>
        ))}
      <RearrangeButton />
      {/* Espace réservé pour que la bannière fixe du mode rénovation
          ne masque pas durablement le bas de l'Accueil. */}
      {renovation && renovation.componentIds.length > 0 && <div className="h-[92px]" />}
      <div className="h-[1px]" />
      <RenovationAlertBanner />
    </>
  )
}

/** Bouton rond en bas de l'Accueil : ouvre « Réarranger ». */
function RearrangeButton() {
  const { t } = useI18n()
  return (
    <Link to="/reorganiser" className="mx-auto mt-[17px] mb-[16px] flex w-fit flex-col items-center gap-[4px] active:opacity-70">
      <span className="flex h-[47px] w-[47px] items-center justify-center rounded-full bg-[#e2e2e2] text-ink">
        <ArrowDownUp size={22} strokeWidth={1.6} />
      </span>
      <span className="text-[16px] text-ink">{t.rearrange.button}</span>
    </Link>
  )
}

function CompactHeader({ visible }: { visible: boolean }) {
  const { alarm } = useDemo()
  const { t } = useI18n()
  return (
    <div
      className={`pt-safe fixed inset-x-0 top-0 z-20 mx-auto max-w-[600px] bg-card shadow-card transition-opacity duration-150 ${visible ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
    >
      <p className="flex h-[32px] items-start justify-center text-[15px] text-ink">{t.alarm[alarm.mode]}</p>
    </div>
  )
}

function AlarmHeader({ now, sentinelRef }: { now: number; sentinelRef: Ref<HTMLDivElement> }) {
  const { alarm, pending, openModeSheet, openPin } = useDemo()
  const isPending = pending?.kind === 'arm' || pending?.kind === 'disarm'
  const { variant, icon } = alarmVisual(alarm.mode, 56)
  const { t } = useI18n()

  const onTap = () => (alarm.mode === 'off' ? openModeSheet() : openPin({ kind: 'disarm' }))

  return (
    <div className="pt-safe relative flex flex-col items-center pb-[12px]">
      <LanguageToggle className="absolute top-[calc(env(safe-area-inset-top)+10px)] right-[12px]" />
      <div className="h-[38px]" />
      <StatusCircle size={128} variant={variant} pending={isPending} onClick={onTap} label={t.alarm.change}>
        {icon}
      </StatusCircle>
      <div ref={sentinelRef} className="mt-[6px] flex flex-col items-center leading-[20px]">
        <p className="text-[16px] text-ink">{isPending ? (pending?.kind === 'disarm' ? t.alarm.disarming : t.alarm.arming) : t.alarm[alarm.mode]}</p>
        <p className="mt-[2px] flex items-center gap-[7px] text-[15px] tracking-[0.03em] text-ink">
          <span>{alarm.by}</span>
          <Broadcast className="text-ink" />
          <span>{relativeLabel(alarm.at, now, t.time)}</span>
        </p>
      </div>
    </div>
  )
}

function LocksCard({ now }: { now: number }) {
  const { door, pending, openPin } = useDemo()
  const isPending = pending?.kind === 'door'
  const { t } = useI18n()
  return (
    <Card
      title={t.home.locks}
      chevron
      extra={
        <span aria-disabled="true" className="flex h-[21px] items-center gap-[5px] rounded-full bg-sos px-[8px] text-[13px] font-medium text-white">
          <Bell size={13} strokeWidth={2} />
          {t.home.learnMore}
        </span>
      }
    >
      <div className="flex flex-col items-center pt-[3px] pb-[11px]">
        <StatusCircle
          size={72}
          variant={door.locked ? 'black' : 'white'}
          pending={isPending}
          onClick={() => openPin({ kind: 'door', lock: !door.locked })}
          label={door.locked ? t.home.unlockDoor : t.home.lockDoor}
        >
          {door.locked ? <LockKeyhole size={26} strokeWidth={2} /> : <LockKeyholeOpen size={26} strokeWidth={2} />}
        </StatusCircle>
        <p className="mt-[8px] text-[16px] text-ink">{t.doorName}</p>
        <p className="mt-[2px] text-[15px] tracking-[0.03em] text-muted">{relativeLabel(door.at, now, t.time)}</p>
      </div>
    </Card>
  )
}

/**
 * Work with Verisure : carte compacte, à l'identique de la capture.
 * Pas d'en-tête standard de 44 px du composant Card : titre et texte sont
 * dans le même bloc, illustration à droite centrée verticalement.
 * Hauteur totale visée ~133 px (capture : 203 px physiques ≈ 133 px CSS) :
 * padding vertical 2×25 px + image 83 px = 133 px (sans bordure).
 * L'image (359×314, ratio ~1,14) est affichée en 150×83 px avec
 * object-cover centré : recadrage ~1,8:1, sans déformation (testé : les
 * 4 logos Hue / Yale / Nuki / LIFX restent lisibles).
 * La carte garde le fond, l'ombre et les marges des autres tuiles,
 * sans bordure ni chevron. Toute la carte est cliquable : elle ouvre
 * l'onboarding Works with Verisure.
 */
function WorkWithVerisureCard() {
  const { t } = useI18n()
  return (
    <Link to="/plus/fonctionnalites/works-with-verisure" className="mx-[7px] mb-[7px] flex items-center gap-[12px] rounded-[7px] bg-card px-[20px] py-[25px] shadow-card active:opacity-80">
      <div className="flex-1">
        <h2 className="text-[14px] font-medium tracking-[0.01em] text-ink uppercase">{t.home.workWithVerisure}</h2>
        <p className="mt-[6px] text-[15px] leading-[20px] text-ink">{t.home.workWithVerisureText}</p>
      </div>
      <img src={worksImage} alt="" width={150} height={83} className="h-[83px] w-[150px] shrink-0 object-cover" />
    </Link>
  )
}

function FireCard() {
  const { t } = useI18n()
  return (
    <Card title={t.home.fire}>
      <div className="grid grid-cols-2 px-2 pt-[34px] pb-[26px]">
        <div className="flex flex-col items-center">
          <SmokeDetector />
          <p className="mt-[4px] text-[15px] text-ink">{t.home.deviceStatus}</p>
          <p className="text-[13px] tracking-[0.06em] text-ok">{t.home.allGood}</p>
        </div>
        <div className="flex flex-col items-center">
          <FireDrillPhone />
          <p className="mt-[4px] text-[15px] text-ink">{t.home.fireDrill}</p>
          <p aria-disabled="true" className="text-[13px] tracking-[0.06em] text-brand">
            {t.home.startNow}
          </p>
        </div>
      </div>
    </Card>
  )
}

function GuardianCard() {
  const { t } = useI18n()
  return (
    <Card title={t.home.guardian} chevron>
      <div className="flex flex-col items-center px-[13px] pt-[2px]">
        <Link
          to="/sos"
          aria-label={t.home.triggerSos}
          className="flex h-[64px] w-[64px] items-center justify-center rounded-full border-2 border-white bg-sos text-[25px] text-white shadow-round active:brightness-90"
        >
          SOS
        </Link>
        <p className="mt-[10px] text-[16px] text-ink">{t.home.triggerSos}</p>
        <div className="mt-[14px] h-px w-full bg-line" />
        <p className="mt-[11px] px-4 text-center text-[14px] leading-[18px] text-muted">
          {t.home.sosHelp}
        </p>
        <Link
          to="/sos-timer"
          className="mt-[11px] mb-[13px] flex h-[48px] w-full items-center justify-center rounded-[4px] border-2 border-line text-[14px] font-medium tracking-[0.09em] text-brand active:bg-bg"
        >
          {t.home.sosTimer}
        </Link>
      </div>
    </Card>
  )
}

function DoorsWindowsCard({ now }: { now: number }) {
  const { doorsWindowsAt } = useDemo()
  const { t } = useI18n()
  return (
    <Card title={t.home.doorsWindows} chevron to="/portes-fenetres">
      <div className="flex items-center gap-[20px] pr-4 pb-[16px] pl-[20px]">
        <DoorIcon className="text-ink" />
        <div>
          <p className="text-[16px] text-ink">{t.home.allClosed}</p>
          <p className="mt-[2px] text-[15px] tracking-[0.02em] text-muted">{dayTimeLabel(doorsWindowsAt, now, t.time)}</p>
        </div>
      </div>
    </Card>
  )
}

/**
 * Climat : d'après la capture, seule la pièce la plus chaude est affichée,
 * sans humidité ni ligne pour la pièce la plus froide (la page Climat
 * complète reste accessible via le chevron).
 */
function ClimateCard({ now }: { now: number }) {
  const { climate } = useDemo()
  const { t } = useI18n()
  const hottest = [...climate].sort((a, b) => b.temperature - a.temperature)[0]
  return (
    <Card title={t.home.climate} chevron to="/climat">
      <div className="px-[20px]">
        <div className="flex items-center pt-[4px] pb-[11px]">
          <div className="flex-1">
            <p className="text-[16px] text-ink">{t.climate.rooms[hottest.room]}</p>
            <p className="mt-[5px] text-[14px] tracking-[0.02em] text-ink">
              {t.home.highest}, <span className="text-muted">{relativeLabel(hottest.at, now, t.time)}</span>
            </p>
          </div>
          <span className="text-[22px] text-ink">{hottest.temperature.toFixed(1)}°</span>
        </div>
      </div>
    </Card>
  )
}

/**
 * Bannière d'alerte du mode rénovation actif, d'après la capture de
 * l'app d'origine : jaune, arrondie, fixe juste au-dessus de la
 * barre de navigation du bas, visible même en faisant défiler
 * l'Accueil. Le nombre d'alertes est le nombre de composants
 * désactivés sélectionnés dans le guide. Le clic ouvre l'écran
 * « Mode Rénovation actif » (date de fin, composants désactivés
 * et trois choix revenant aux écrans du guide).
 */
function RenovationAlertBanner() {
  const { renovation } = useDemo()
  const { t } = useI18n()
  const navigate = useNavigate()
  if (!renovation || renovation.componentIds.length === 0) return null
  const count = renovation.componentIds.length
  const title =
    count === 1
      ? t.renovation.alertTitleOne
      : t.renovation.alertTitleMany.replace('{count}', String(count))
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[calc(58px+env(safe-area-inset-bottom)+8px)] z-20 mx-auto max-w-[600px] px-[18px]">
      <button
        type="button"
        onClick={() => navigate('/mode-renovation-actif')}
        className="pointer-events-auto flex w-full items-center gap-[14px] rounded-[12px] bg-[#ffc400] px-[18px] py-[14px] text-left text-ink shadow-card active:opacity-80"
      >
        <Info size={26} strokeWidth={1.7} className="shrink-0" />
        <span className="flex-1">
          <span className="block text-[17px] leading-[21px] font-medium">{title}</span>
          <span className="block text-[14px] leading-[18px]">{t.renovation.alertMore}</span>
        </span>
        <ChevronDown size={24} strokeWidth={2} className="shrink-0" />
      </button>
    </div>
  )
}
