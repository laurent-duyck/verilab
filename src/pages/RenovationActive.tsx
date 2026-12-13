import { Link, Navigate, useNavigate } from 'react-router'
import { PaintRoller } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { CAMERAS } from '../store/seed'
import { useDemo } from '../store/demoStore'

/**
 * Mode Rénovation actif, écran ouvert en appuyant sur la bannière
 * d'alerte jaune de l'Accueil, d'après la capture de Laurent,
 * converti en mode clair comme le reste du projet. La barre de
 * navigation du bas reste visible (écran dans l'AppShell, onglet
 * Accueil actif) : en-tête avec « FERMER » en rouge à gauche et
 * « Mode Rénovation actif » centré, icône de rouleau de peinture
 * et date de fin dynamique du mode actif (jour + mois abrégé en
 * majuscules), texte explicatif, liste à puces des composants
 * actuellement désactivés (nom démo, tiret, type) et trois grands
 * boutons bordés à texte rouge.
 *
 * Les trois choix reviennent aux écrans déjà faits du guide
 * (Laurent : « Les 3 choix reviennent au écran qu'on a déjà
 * fait »), ouverts directement via l'état de navigation passé à
 * la page du guide : « MODIFIER LA DATE DE FIN » ouvre l'étape 3
 * avec le calendrier ouvert et la date actuelle présélectionnée,
 * « DÉSACTIVER UN AUTRE APPAREIL » ouvre l'étape 4 avec tous les
 * composants de Verilab, ceux déjà désactivés cochés, et
 * « RÉINSTALLER L'APPAREIL » ouvre l'écran de sélection du
 * composant à activer. FERMER revient à l'Accueil. Si le mode
 * rénovation n'est pas actif, redirection vers l'Accueil : aucune
 * donnée inventée.
 */
export function RenovationActive() {
  const { t } = useI18n()
  const r = t.renovation
  const { sensors, sensorNames, renovation } = useDemo()
  const navigate = useNavigate()

  if (!renovation || renovation.componentIds.length === 0) {
    return <Navigate to="/" replace />
  }

  // Composants de démonstration de Verilab, mêmes noms et types
  // que dans le guide : capteurs d'ouverture du store, VoicePad
  // démo, caméras, détecteur de fumée et serrure connectée démo.
  const components = [
    ...sensors.map((sensor) => ({
      id: `sensor-${sensor.id}`,
      name: sensorNames[sensor.id] ?? t.doorsWindows.sensors[sensor.id],
      type: r.sensorType,
    })),
    {
      id: 'voicepad-entrance',
      name: r.voicePadName,
      type: r.voicePadType,
    },
    ...CAMERAS.map((id) => ({
      id: `camera-${id}`,
      name: t.cameras.names[id],
      type: r.cameraType,
    })),
    {
      id: 'smoke-garage',
      name: r.smokeName,
      type: r.smokeType,
    },
    {
      id: 'lock-front-door',
      name: r.lockName,
      type: r.lockType,
    },
  ]
  const disabledComponents = components.filter((component) =>
    renovation.componentIds.includes(component.id),
  )

  // Date de fin du mode actif, format jour + mois abrégé localisé
  // en majuscules comme la capture (par exemple « 26 DÉC »).
  const formattedEndDate = renovation.endDate
    ? new Intl.DateTimeFormat(t.time.locale, {
        day: 'numeric',
        month: 'short',
      })
        .format(new Date(renovation.endDate))
        .replace('.', '')
        .toUpperCase()
    : ''

  const openGuide = (initialFlow: 'changeDate' | 'disableAnother' | 'activate') =>
    navigate('/support/renovation', {
      state: { from: 'banner', initialFlow },
    })

  const choices = [
    { label: r.bannerModifyEndDate, flow: 'changeDate' as const },
    { label: r.bannerDisableAnotherDevice, flow: 'disableAnother' as const },
    { label: r.bannerReinstallDevice, flow: 'activate' as const },
  ]

  return (
    <div className="pt-safe bg-bg text-ink">
      <header className="border-b border-line bg-card">
        <div className="grid h-[56px] grid-cols-[1fr_auto_1fr] items-center px-[16px]">
          <Link
            to="/"
            className="justify-self-start text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70"
          >
            {t.common.close}
          </Link>
          <h1 className="text-center text-[17px] leading-[20px] font-medium">
            {r.bannerActiveTitle}
          </h1>
          <span />
        </div>
      </header>

      <div className="px-[24px] pt-[24px] pb-[32px]">
        <p className="flex items-center gap-[14px] text-[17px] leading-[24px]">
          <PaintRoller size={26} strokeWidth={1.6} className="shrink-0" />
          <span>
            {r.bannerEndDate.replace('{date}', formattedEndDate)}
          </span>
        </p>

        <p className="mt-[24px] text-[17px] leading-[26px]">{r.bannerActiveText}</p>

        <p className="mt-[28px] text-[17px] leading-[26px]">
          {r.bannerCurrentlyDisabled}
        </p>
        <ul className="mt-[4px]">
          {disabledComponents.map((component) => (
            <li key={component.id} className="text-[17px] leading-[26px]">
              {'• '}
              {component.name}
              {'  - '}
              {component.type}
            </li>
          ))}
        </ul>

        <div className="mt-[32px] flex flex-col gap-[18px]">
          {choices.map((choice) => (
            <button
              key={choice.flow}
              type="button"
              onClick={() => openGuide(choice.flow)}
              className="flex h-[64px] items-center justify-center rounded-[4px] border border-line bg-card px-[16px] text-center text-[16px] font-medium tracking-[0.06em] text-vivid active:opacity-70"
            >
              {choice.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
