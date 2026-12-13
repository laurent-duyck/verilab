import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Fingerprint,
  Info,
  ScanFace,
  TriangleAlert,
  Wifi,
} from 'lucide-react'
import renovationImage from '../assets/support-renovation.svg'
import installVideoImage from '../assets/support-renovation-install-video.svg'
import dismantlingVideoImage from '../assets/support-renovation-dismantling-video.svg'
import cameraDismantlingVideoImage from '../assets/support-renovation-camera-dismantling-video.svg'
import cameraInstallImage from '../assets/support-renovation-camera-install.svg'
import voicePadDismantlingVideoImage from '../assets/support-renovation-voicepad-dismantling-video.svg'
import voicePadInstallImage from '../assets/support-renovation-voicepad-install.svg'
// Illustrations d'appareils recadrées des captures de Laurent, détourées
// pour le mode clair : détecteur de chocs pour les capteurs d'ouverture
// portes et fenêtres, VoicePad pour le clavier, caméra pour les caméras,
// détecteur de fumée et serrure connectée pour ces composants démo.
import sensorDeviceImage from '../assets/support-renovation-device-sensor.svg'
import cameraDeviceImage from '../assets/support-renovation-device-camera.svg'
import centralUnitDeviceImage from '../assets/support-renovation-device-central.svg'
import voicePadDeviceImage from '../assets/support-renovation-device-voicepad.svg'
import smokeDeviceImage from '../assets/support-renovation-device-smoke.svg'
import lockDeviceImage from '../assets/support-renovation-device-lock.svg'
import { useI18n } from '../i18n/I18nProvider'
import { CAMERAS, CAMERA_SERIALS, type SensorId } from '../store/seed'
import { useDemo } from '../store/demoStore'

/**
 * Support — Rénovation, guide en étapes d'après les captures de l'app
 * d'origine envoyées par Laurent, converti en mode clair comme le reste
 * du projet.
 *
 * Étape 1 « Move Renovation » : en-tête claire avec FERMER à droite,
 * sous-titre centré, illustration, texte du guide, encadré « Attention »
 * à bordure gauche rouge et bouton rouge « DÉMARRER » en bas.
 * Étape 2 « Information importante » : RETOUR à gauche, barre de
 * progression fine (segment rouge d'environ 10 %), introduction,
 * liste à puces rouges, même encadré « Attention » et bouton rouge
 * « CONTINUER » en bas.
 * Étape 3 « Entrez la date de fin » : barre de progression (segment
 * rouge d'environ 43 %), texte d'explication, champ de date ouvrant un
 * calendrier sur mesure en mode clair (mois courant, semaine du lundi,
 * jours passés grisés et non sélectionnables, flèche suivant, flèche
 * précédent seulement au-delà du mois courant) et bouton « SUIVANT »
 * désactivé tant qu'aucune date n'est choisie.
 * Étape 4 « Sélectionnez le composant » : barre de progression
 * (segment rouge d'environ 57 %), liste défilante des composants de
 * démonstration de Verilab (capteurs d'ouverture du store et caméras,
 * mêmes noms et numéros de série fictifs que dans le reste de l'app),
 * sélection multiple par cases à cocher et bouton « DESACTIVER »
 * désactivé tant qu'aucun composant n'est coché. DESACTIVER ouvre la
 * modale « Identification » (biométrie ou mot de passe) par-dessus
 * l'étape 4 assombrie ; « ENTREZ LE MOT DE PASSE » ouvre la modale
 * mot de passe, dont ANNULER revient à la modale Identification.
 * Étape 5 « Prêt à démonter » : pas de RETOUR, barre de progression
 * (segment rouge d'environ 71 %), titre « Désactivation terminée avec
 * succès », texte sur les alarmes, encadré « Attention » avec son
 * nouveau texte (bruit lors de la désactivation) et bouton rouge
 * « SUIVANT » en bas. SUIVANT ouvre la modale « N'oubliez pas »
 * par-dessus l'étape 5 assombrie : même illustration qu'à l'étape 1,
 * texte de rappel, case à cocher « Terminez la désactivation des
 * composants » et pied « J'AI COMPRIS » désactivé tant que la case
 * n'est pas cochée. Étape 6 « Prêt à démonter » (même sous-titre
 * qu'à l'étape 5) : RETOUR réapparaît, barre de progression
 * (segment rouge d'environ 86 %), textes sur les composants
 * désactivés, liste défilante des seuls composants cochés à
 * l'étape 4 dans Verilab (mêmes noms démo, numéros de série fictifs,
 * types et visuels qu'à l'étape 4), chacun avec un chevron rouge à
 * droite, et bouton rouge « SUIVANT » en bas.
 *
 * La page est plein écran, hors AppShell : les captures ne montrent pas
 * la barre de navigation du bas. FERMER retourne à l'onglet Support,
 * DÉMARRER mène à l'étape 2, CONTINUER à l'étape 3, RETOUR revient à
 * l'étape précédente. « SUIVANT » (étape 3, date choisie) mène à
 * l'étape 4. « UTILISER LA BIOMÉTRIE » (modale Identification) et
 * « CONTINUER » (modale mot de passe, activé dès qu'un caractère est
 * saisi) mènent à l'étape 5 : l'écran de saisie du code de
 * vérification n'existe pas encore dans Verilab, faute de capture, et
 * aucun code ni mot de passe attendu n'est vérifié dans la démo.
 * « SUIVANT » (étape 5) ouvre la modale « N'oubliez pas » ; son
 * « J'AI COMPRIS », activé une fois la case cochée, ferme la modale
 * et mène à l'étape 6, dont RETOUR revient à l'étape 5. Le clic sur
 * un composant de l'étape 6 (chevron rouge) mène à l'écran
 * « Démonter composant » : titre centré seul en haut, ni RETOUR ni
 * FERMER en haut, pas de barre de progression, zone vidéo YouTube
 * recadrée de la capture affichée comme image (aucune vraie vidéo
 * externe chargée, clic inerte ; vidéo et instructions du
 * détecteur de la capture, uniquement pour les portes et
 * fenêtres : l'écran ne s'ouvre que pour les capteurs
 * d'ouverture de Verilab, le clic sur une caméra à l'étape 6
 * reste inerte en attendant les instructions caméras que Laurent
 * enverra plus tard), texte
 * d'introduction, 7 étapes numérotées à cercles rouges et bouton
 * rouge « FERMER » en bas, qui revient à l'étape 6, état du guide
 * conservé. Cela vaut aussi quand l'étape 6 est atteinte depuis
 * « VOIR LES INSTRUCTIONS DE DÉMONTAGE » de l'écran de gestion.
 * « SUIVANT » (étape 6)
 * active le mode rénovation dans le store démo (composants cochés
 * à l'étape 4, date de fin de l'étape 3) et retourne à l'Accueil,
 * où une bannière d'alerte jaune fixe, juste au-dessus de la barre
 * de navigation, affiche le nombre de composants désactivés :
 * interprétation à confirmer, l'action exacte de ce SUIVANT
 * n'ayant pas été précisée. Aucun composant n'est retiré des
 * autres pages. La date et la sélection restent en
 * état local du guide jusqu'à cette activation ; le
 *
 * Si le mode rénovation est déjà actif quand la personne rouvre le
 * guide depuis la carte « Rénover » de Support, l'écran d'arrivée
 * est l'écran de gestion « Move Renovation » (pas de RETOUR, pas de
 * barre de progression, pas d'encadré Attention) : même illustration
 * et même texte qu'à l'étape 1, puis quatre actions. Interprétations
 * à confirmer par Laurent : « VOIR LES INSTRUCTIONS DE DÉMONTAGE »
 * mène à l'étape 6 avec les seuls composants désactivés du mode
 * actif (RETOUR et SUIVANT reviennent alors à l'écran de gestion) ;
 * « CHANGER DATE DE FIN » mène à l'étape 3 et ouvre directement le
 * calendrier, date actuelle présélectionnée ; choisir une date le
 * referme, et SUIVANT met à jour la date du mode actif puis
 * revient à l'écran de gestion ; « DÉSACTIVER UN AUTRE COMPOSANT »
 * mène à l'étape 4 avec TOUS les composants de Verilab affichés,
 * ceux déjà désactivés du mode actif cochés, et le parcours existant
 * (identification, étapes 5 et 6) met à jour le mode actif avec la
 * sélection résultante ; « ACTIVER LE COMPOSANT » mène à l'écran
 * « Sélectionnez le composant » à activer : RETOUR, barre de
 * progression (segment rouge d'environ 10 %), texte « Choisissez
 * les appareils que vous souhaitez activer. », section
 * « Composants déjà désactivés » listant les seuls composants
 * désactivés du mode actif, sélection unique par boutons radio
 * (anneau rouge avec point central quand sélectionné, la capture
 * montrant un radio blanc rempli sur fond sombre) et bouton
 * « ACTIVER LE COMPOSANT » désactivé tant qu'aucun composant
 * n'est sélectionné, puis rouge plein mais inerte, faute de
 * capture de l'écran suivant : aucun composant n'est réellement
 * réactivé dans le store. Une fois un composant sélectionné,
 * « ACTIVER LE COMPOSANT » mène à l'écran d'emplacement /
 * renommage : RETOUR, barre de progression (segment rouge
 * d'environ 43 %), question dynamique selon le type du
 * composant (« Où se trouve le Capteur d'ouverture ? » / « Où se
 * trouve la Caméra ? », gabarits i18n par type pour les articles),
 * visuel de l'appareil centré, champ prérempli avec le nom actuel
 * du composant et libellé « Emplacement de l'appareil », texte
 * d'aide, et bouton « SUIVANT » désactivé si le champ est vide.
 * Le nouveau nom reste en état local du guide : le composant
 * n'est pas renommé dans le store dans cette PR. SUIVANT mène à
 * l'écran « Installer composant » : RETOUR, barre de progression
 * (segment rouge d'environ 57 %), variante selon le type du
 * composant sélectionné. Capteur d'ouverture : zone vidéo
 * YouTube recadrée de la capture affichée comme image (aucune
 * vraie vidéo externe chargée, clic inerte), texte d'aide,
 * 5 étapes numérotées à cercles rouges. Caméra : image du
 * support mural recadrée de la capture, bloc d'avertissement
 * « Il s'agit d'un composant avec détection WiFi », 4 étapes
 * numérotées ; la fin de la 4e étape, coupée sur la capture,
 * est complétée par « des aiguilles d'une montre. », sens
 * inverse du démontage, complétion déduite à confirmer. Lien
 * « BESOIN D'AIDE ? » inerte, faute de capture de son écran.
 * SUIVANT mène à l'écran de connexion : RETOUR, barre de
 * progression (segment rouge d'environ 71 %), sous-titre
 * dynamique selon le type du composant (« Connexion de Capteur
 * d'ouverture » / « Connexion de Caméra », gabarits i18n par
 * type), icône Wi-Fi verte centrée, titre « Bonne puissance du
 * signal » et texte « Génial! … ». SUIVANT applique réellement
 * la réactivation dans le store démo et mène à l'écran final
 * « Réinstallation terminée » : ni RETOUR ni FERMER, barre de
 * progression rouge à 100 %, grand cercle vert à coche blanche,
 * carte avec la ligne dynamique de réinstallation selon le type
 * et « Télésurveillance Verisure activée », texte des composants
 * restants en mode rénovation, bouton bordé « RÉACTIVER UN
 * AUTRE COMPOSANT » (masqué s'il n'en reste aucun, sinon retour
 * à la sélection) et bouton rouge « COMPLÉTER » vers l'Accueil :
 * branchements logiques à confirmer. Le composant réactivé est
 * retiré des composants désactivés du mode actif ; si c'était le
 * dernier, le mode se termine et la bannière jaune de l'Accueil
 * disparaît, sinon elle affiche le nouveau nombre d'alertes. Le
 * nom saisi est appliqué via renameSensor pour les capteurs
 * d'ouverture ; les caméras n'ont pas de mécanisme de renommage
 * dans le store, leur nom saisi reste donc en état local.
 * mot de passe tapé reste en état local éphémère de sa modale,
 * jamais stocké ni envoyé, effacé à la fermeture.
 *
 * Depuis l'écran « Mode Rénovation actif » ouvert par la bannière
 * jaune de l'Accueil, les trois choix reviennent aux écrans déjà
 * faits (Laurent : « Les 3 choix reviennent au écran qu'on a déjà
 * fait ») : l'écran initial est passé par l'état de navigation
 * (initialFlow) — changement de date (étape 3, calendrier ouvert,
 * date actuelle présélectionnée), désactiver un autre appareil
 * (étape 4, tous les composants, déjà désactivés cochés) ou
 * réinstaller l'appareil (sélection du composant à activer).
 * Retours choisis quand on vient de la bannière : RETOUR depuis
 * l'écran initial et SUIVANT après changement de date reviennent
 * à l'écran « Mode Rénovation actif », FERMER revient à
 * l'Accueil ; les fins de parcours existantes sont inchangées
 * (étape 6 et COMPLÉTER vers l'Accueil).
 *
 * Illustration (étape 1) : recadrage exact de la capture de Laurent
 * (échelle, femme en salopette rouge qui peint au rouleau, homme
 * accroupi avec un pot de peinture). Son fond d'origine est sombre :
 * elle s'affiche donc comme un panneau sombre sur la page claire. Le
 * fichier .svg embarque le JPEG recadré en data URI : le connecteur
 * GitHub de Muse ne peut envoyer que du texte, donc le .jpg n'a pas pu
 * être poussé directement. Pour revenir à un vrai .jpg, il suffit de
 * déposer support-renovation.jpg dans src/assets et de changer
 * l'import ci-dessus.
 */
export function Renovation() {
  const { t } = useI18n()
  const r = t.renovation
  const { sensors, sensorNames, renovation, activateRenovation, renameSensor } =
    useDemo()
  const navigate = useNavigate()
  const location = useLocation()
  // Écran initial demandé par l'écran « Mode Rénovation actif »
  // (bannière jaune de l'Accueil) : ses trois choix reviennent aux
  // écrans déjà faits du guide.
  const navState = location.state as {
    from?: string
    initialFlow?: 'changeDate' | 'disableAnother' | 'activate'
  } | null
  const fromBanner = navState?.from === 'banner'
  const initialFlow = fromBanner ? navState?.initialFlow : undefined
  // Écran de gestion si le mode rénovation est déjà actif à l'ouverture,
  // sauf écran initial demandé depuis la bannière.
  const [screen, setScreen] = useState<
    'manage' | 'guide' | 'dismantling' | 'activate' | 'activateLocation' | 'activateInstall' | 'activateConnection' | 'activateDone'
  >(
    initialFlow === 'activate'
      ? 'activate'
      : initialFlow
        ? 'guide'
        : renovation
          ? 'manage'
          : 'guide',
  )
  // Parcours lancé depuis l'écran de gestion (ou la bannière), pour les retours.
  const [manageFlow, setManageFlow] = useState<
    'none' | 'instructions' | 'changeDate' | 'disableAnother'
  >(
    initialFlow === 'changeDate'
      ? 'changeDate'
      : initialFlow === 'disableAnother'
        ? 'disableAnother'
        : 'none',
  )
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(
    initialFlow === 'changeDate' ? 3 : initialFlow === 'disableAnother' ? 4 : 1,
  )
  const [endDate, setEndDate] = useState<Date | null>(() =>
    renovation?.endDate ? new Date(renovation.endDate) : null,
  )
  const [calendarOpen, setCalendarOpen] = useState(initialFlow === 'changeDate')
  const [selected, setSelected] = useState<string[]>(() => renovation?.componentIds ?? [])
  const [modal, setModal] = useState<'none' | 'identification' | 'password'>('none')
  const [reminderOpen, setReminderOpen] = useState(false)
  const [reminderChecked, setReminderChecked] = useState(false)
  // Écran d'activation : sélection unique, aucun présélectionné.
  const [activateSelected, setActivateSelected] = useState<string | null>(null)
  // Écran d'emplacement : nouveau nom, état local seulement.
  const [activateName, setActivateName] = useState('')
  // Instructions de démontage : variante selon le type cliqué à
  // l'étape 6 (portes et fenêtres, ou caméra).
  const [dismantlingKind, setDismantlingKind] = useState<
    'sensor' | 'camera' | 'voicepad'
  >('sensor')
  // Détecteur de fumée et serrure connectée : instructions de
  // démontage pas encore envoyées par Laurent, leur clic à
  // l'étape 6 reste inerte en attendant leurs captures.
  const bullets = [r.bullet1, r.bullet2, r.bullet3, r.bullet4]
  const installSteps = [
    r.installStep1,
    r.installStep2,
    r.installStep3,
    r.installStep4,
    r.installStep5,
  ]
  const dismantleSteps = [
    r.dismantleStep1,
    r.dismantleStep2,
    r.dismantleStep3,
    r.dismantleStep4,
    r.dismantleStep5,
    r.dismantleStep6,
    r.dismantleStep7,
  ]
  const cameraInstallSteps = [
    r.installCameraStep1,
    r.installCameraStep2,
    r.installCameraStep3,
    r.installCameraStep4,
  ]
  const voicePadInstallSteps = [
    r.installVoicePadStep1,
    r.installVoicePadStep2,
    r.installVoicePadStep3,
    r.installVoicePadStep4,
    r.installVoicePadStep5,
    r.installVoicePadStep6,
  ]
  const voicePadDismantleSteps = [
    r.dismantleVoicePadStep1,
    r.dismantleVoicePadStep2,
    r.dismantleVoicePadStep3,
    r.dismantleVoicePadStep4,
    r.dismantleVoicePadStep5,
    r.dismantleVoicePadStep6,
  ]
  const cameraDismantleSteps = [
    r.dismantleCameraStep1,
    r.dismantleCameraStep2,
    r.dismantleCameraStep3,
    r.dismantleCameraStep4,
    r.dismantleCameraStep5,
    r.dismantleCameraStep6,
  ]

  // Composants de démonstration de Verilab, tels quels : capteurs
  // d'ouverture du store (noms personnalisés éventuels compris),
  // VoicePad démo, caméras, détecteur de fumée et serrure
  // connectée démo, avec leurs numéros de série fictifs.
  const deviceImage = (
    kind: 'sensor' | 'camera' | 'voicepad' | 'smoke' | 'lock',
  ) =>
    kind === 'camera'
      ? cameraDeviceImage
      : kind === 'voicepad'
        ? voicePadDeviceImage
        : kind === 'smoke'
          ? smokeDeviceImage
          : kind === 'lock'
            ? lockDeviceImage
            : sensorDeviceImage
  const components = [
    ...sensors.map((sensor) => ({
      id: `sensor-${sensor.id}`,
      name: sensorNames[sensor.id] ?? t.doorsWindows.sensors[sensor.id],
      serial: sensor.serial,
      type: r.sensorType,
      kind: 'sensor' as const,
    })),
    // VoicePad (clavier) démo : nom de pièce générique et numéro de
    // série fictif, aucun VoicePad démo n'existant encore dans le
    // projet. Placé entre les capteurs et les caméras, comme sur la
    // capture d'illustrations de Laurent ; l'Unité Centrale reste en
    // fin de liste, non désactivable.
    {
      id: 'voicepad-entrance',
      name: r.voicePadName,
      serial: '2VP9 K7M3',
      type: r.voicePadType,
      kind: 'voicepad' as const,
    },
    ...CAMERAS.map((id) => ({
      id: `camera-${id}`,
      name: t.cameras.names[id],
      serial: CAMERA_SERIALS[id],
      type: r.cameraType,
      kind: 'camera' as const,
    })),
    // Détecteur de fumée et serrure connectée démo : noms de
    // pièces génériques et numéros de série fictifs, aucun
    // composant démo de ces types n'existant encore dans le
    // projet. Placés après les caméras ; l'Unité Centrale reste
    // en fin de liste de l'étape 4, non désactivable. Laurent a
    // demandé qu'ils puissent être désactivés eux aussi.
    {
      id: 'smoke-garage',
      name: r.smokeName,
      serial: '2SMK 5T8R',
      type: r.smokeType,
      kind: 'smoke' as const,
    },
    {
      id: 'lock-front-door',
      name: r.lockName,
      serial: '2LCK 9D4F',
      type: r.lockType,
      kind: 'lock' as const,
    },
  ]

  // Étape 6 : seuls les composants cochés à l'étape 4 dans Verilab.
  const selectedComponents = components.filter((component) =>
    selected.includes(component.id),
  )

  // Écran d'activation : seuls les composants désactivés du mode actif.
  const disabledComponents = components.filter((component) =>
    (renovation?.componentIds ?? []).includes(component.id),
  )
  // Cherché dans tous les composants : il reste affiché à l'écran
  // final après son retrait des composants désactivés.
  const activateComponent = components.find(
    (component) => component.id === activateSelected,
  )
  const remainingCount = renovation?.componentIds.length ?? 0

  const toggleComponent = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )

  const openManage = () => {
    setManageFlow('none')
    setScreen('manage')
  }

  // Retour à l'écran d'origine du parcours : écran « Mode
  // Rénovation actif » si on vient de la bannière de l'Accueil,
  // sinon écran de gestion du guide.
  const openReturn = () => {
    if (fromBanner) {
      navigate('/mode-renovation-actif')
    } else {
      openManage()
    }
  }

  const locale = t.time.locale
  const formattedEndDate = endDate
    ? new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(endDate)
    : null

  return (
    <div className="pt-safe pb-safe mx-auto flex h-dvh max-w-[600px] flex-col bg-bg text-ink">
      <header className="border-b border-line bg-card">
        <div className="grid h-[56px] grid-cols-[1fr_auto_1fr] items-center px-[16px]">
          {screen === 'activateDone' ? (
            <span />
          ) : screen === 'activate' ||
            screen === 'activateLocation' ||
            screen === 'activateInstall' ||
            screen === 'activateConnection' ||
            (screen === 'guide' && step > 1 && step !== 5) ? (
            <button
              type="button"
              onClick={() => {
                if (screen === 'activateConnection') {
                  setScreen('activateInstall')
                } else if (screen === 'activateInstall') {
                  // Retour à l'emplacement, nom saisi conservé.
                  setScreen('activateLocation')
                } else if (screen === 'activateLocation') {
                  // Retour à la sélection, composant conservé.
                  setScreen('activate')
                } else if (screen === 'activate') {
                  openReturn()
                } else if (
                  (manageFlow === 'instructions' && step === 6) ||
                  (manageFlow === 'changeDate' && step === 3) ||
                  (manageFlow === 'disableAnother' && step === 4)
                ) {
                  openReturn()
                } else {
                  setStep(step === 6 ? 5 : step === 4 ? 3 : step === 3 ? 2 : 1)
                }
              }}
              className="justify-self-start text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70"
            >
              {r.back}
            </button>
          ) : (
            <span />
          )}
          <h1 className="text-center text-[17px] leading-[20px] font-medium">
            {screen === 'dismantling' ? r.dismantleTitle : r.title}
          </h1>
          {screen === 'activateDone' || screen === 'dismantling' ? (
            <span />
          ) : (
            <Link
              to={fromBanner ? '/' : '/support'}
              className="justify-self-end text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70"
            >
              {t.common.close}
            </Link>
          )}
        </div>
        {(screen === 'activate' ||
          screen === 'activateLocation' ||
          screen === 'activateInstall' ||
          screen === 'activateConnection' ||
          screen === 'activateDone' ||
          (screen === 'guide' && step > 1)) && (
          <div className="h-[3px] bg-line">
            <div
              className={`h-full bg-vivid ${
                screen === 'activateDone'
                  ? 'w-full'
                  : screen === 'activate' || step === 2
                    ? 'w-[10%]'
                    : screen === 'activateLocation' || step === 3
                      ? 'w-[43%]'
                      : screen === 'activateInstall' || step === 4
                        ? 'w-[57%]'
                        : screen === 'activateConnection' || step === 5
                          ? 'w-[71%]'
                          : 'w-[86%]'
              }`}
            />
          </div>
        )}
      </header>

      {screen !== 'dismantling' && (
        <p className="border-b border-line bg-card px-[16px] py-[14px] text-center text-[16px] font-medium">
          {screen === 'activateDone'
          ? r.reinstallDoneTitle
          : screen === 'activateConnection'
          ? activateComponent?.kind === 'camera'
            ? r.connectionCamera
            : activateComponent?.kind === 'voicepad'
              ? r.connectionVoicePad
              : activateComponent?.kind === 'smoke'
                ? r.connectionSmoke
                : activateComponent?.kind === 'lock'
                  ? r.connectionLock
                  : r.connectionSensor
          : screen === 'activateInstall'
            ? r.installTitle
            : screen === 'activateLocation'
              ? activateComponent?.kind === 'camera'
                ? r.whereIsCamera
                : activateComponent?.kind === 'voicepad'
                  ? r.whereIsVoicePad
                  : activateComponent?.kind === 'smoke'
                    ? r.whereIsSmoke
                    : activateComponent?.kind === 'lock'
                      ? r.whereIsLock
                      : r.whereIsSensor
              : screen === 'activate'
                ? r.selectTitle
                : screen === 'manage' || step === 1
                  ? r.subtitle
                  : step === 2
                    ? r.infoTitle
                    : step === 3
                      ? r.endDateTitle
                      : step === 4
                        ? r.selectTitle
                        : r.readyTitle}
        </p>
      )}

      {screen === 'dismantling' ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <img
            src={
              dismantlingKind === 'camera'
                ? cameraDismantlingVideoImage
                : dismantlingKind === 'voicepad'
                  ? voicePadDismantlingVideoImage
                  : dismantlingVideoImage
            }
            alt=""
            className="w-full shrink-0 object-contain"
          />

          {dismantlingKind === 'sensor' && (
            <p className="mt-[20px] px-[24px] text-[17px] leading-[26px]">
              {r.dismantleIntro}
            </p>
          )}

          <ol className="mt-[12px]">
            {(dismantlingKind === 'camera'
              ? cameraDismantleSteps
              : dismantlingKind === 'voicepad'
                ? voicePadDismantleSteps
                : dismantleSteps
            ).map((dismantleStep, index) => (
              <li
                key={dismantleStep}
                className="flex gap-[16px] border-b border-line px-[24px] py-[18px]"
              >
                <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-vivid text-[15px] font-medium text-white">
                  {index + 1}
                </span>
                <span className="text-[17px] leading-[26px]">{dismantleStep}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : screen === 'activateDone' ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="mt-[48px] flex justify-center">
            <span className="flex h-[96px] w-[96px] items-center justify-center rounded-full bg-[#16a34a] text-white">
              <Check size={52} strokeWidth={2.4} />
            </span>
          </div>

          <div className="mx-[16px] mt-[40px] rounded-[8px] bg-card shadow-card">
            <p className="flex items-center gap-[12px] px-[16px] py-[18px] text-[16px] leading-[22px]">
              <Check
                size={22}
                strokeWidth={2.4}
                className="shrink-0 text-[#16a34a]"
              />
              <span>
                {activateComponent?.kind === 'camera'
                  ? r.reinstalledCamera
                  : activateComponent?.kind === 'voicepad'
                    ? r.reinstalledVoicePad
                    : activateComponent?.kind === 'smoke'
                      ? r.reinstalledSmoke
                      : activateComponent?.kind === 'lock'
                        ? r.reinstalledLock
                        : r.reinstalledSensor}
              </span>
            </p>
            <p className="flex items-center gap-[12px] border-t border-line px-[16px] py-[18px] text-[16px] leading-[22px]">
              <Check
                size={22}
                strokeWidth={2.4}
                className="shrink-0 text-[#16a34a]"
              />
              <span>{r.monitoringActivated}</span>
            </p>
          </div>
        </div>
      ) : screen === 'activateConnection' ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="mt-[64px] flex justify-center text-[#16a34a]">
            <Wifi size={72} strokeWidth={1.6} />
          </div>

          <h2 className="mt-[32px] px-[24px] text-center text-[20px] leading-[26px] font-medium">
            {r.goodSignalTitle}
          </h2>

          <p className="mt-[16px] px-[24px] text-center text-[17px] leading-[26px]">
            {r.goodSignalText}
          </p>
        </div>
      ) : screen === 'activateInstall' ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          {activateComponent?.kind === 'smoke' ||
          activateComponent?.kind === 'lock' ? (
            // Remontage détecteur de fumée / serrure connectée :
            // instructions pas encore envoyées par Laurent.
            // Variante minimale honnête : illustration de
            // l'appareil et texte d'aide générique, sans étapes
            // inventées ni instructions d'un autre appareil.
            <div className="flex justify-center px-[24px] pt-[36px]">
              <img
                src={deviceImage(activateComponent.kind)}
                alt=""
                className="h-[160px] w-[160px] object-contain"
              />
            </div>
          ) : (
            <img
              src={
                activateComponent?.kind === 'camera'
                  ? cameraInstallImage
                  : activateComponent?.kind === 'voicepad'
                    ? voicePadInstallImage
                    : installVideoImage
              }
              alt=""
              className="w-full shrink-0 object-contain"
            />
          )}

              {activateComponent?.kind === 'camera' ? (
            <div className="flex gap-[16px] border-b border-line px-[24px] py-[18px]">
              <TriangleAlert
                size={32}
                strokeWidth={1.6}
                className="mt-[2px] shrink-0 text-ink"
              />
              <div>
                <p className="text-[17px] leading-[24px] font-bold">
                  {r.installCameraWifiTitle}
                </p>
                <p className="mt-[6px] text-[17px] leading-[26px]">
                  {r.installCameraWifiText}
                </p>
              </div>
            </div>
          ) : activateComponent?.kind === 'voicepad' ? null : (
            // Texte d'aide générique, aussi pour le détecteur de
            // fumée et la serrure en attendant leurs instructions.
            <p className="mt-[20px] px-[24px] text-[17px] leading-[26px]">
              {r.installHelpText}
            </p>
          )}

          <ol className="mt-[12px]">
            {(activateComponent?.kind === 'camera'
              ? cameraInstallSteps
              : activateComponent?.kind === 'voicepad'
                ? voicePadInstallSteps
                : activateComponent?.kind === 'smoke' ||
                    activateComponent?.kind === 'lock'
                  ? []
                  : installSteps
            ).map((installStep, index) => (
              <li
                key={installStep}
                className="flex gap-[16px] border-b border-line px-[24px] py-[18px]"
              >
                <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-vivid text-[15px] font-medium text-white">
                  {index + 1}
                </span>
                <span className="text-[17px] leading-[26px]">{installStep}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : screen === 'activateLocation' ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <div className="mt-[36px] flex justify-center text-ink">
            <span className="flex h-[120px] w-[80px] items-center justify-center">
              <img
                src={deviceImage(activateComponent?.kind ?? 'sensor')}
                alt=""
                className="h-[120px] w-[80px] object-contain"
              />
            </span>
          </div>

          <div className="mx-[24px] mt-[36px] border-b-2 border-line bg-card px-[16px] pt-[10px] pb-[12px]">
            <label
              htmlFor="renovation-activate-name"
              className="block text-[13px] leading-[16px] text-muted"
            >
              {r.deviceLocation}
            </label>
            <input
              id="renovation-activate-name"
              type="text"
              value={activateName}
              onChange={(event) => setActivateName(event.target.value)}
              className="mt-[2px] w-full bg-transparent text-[17px] leading-[24px] text-ink outline-none"
            />
          </div>

          <p className="mt-[16px] px-[24px] text-center text-[15px] leading-[21px] text-muted">
            {r.locationHelp}
          </p>
        </div>
      ) : screen === 'activate' ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <p className="mt-[20px] px-[24px] text-[17px] leading-[26px] text-muted">
            {r.activateIntro}
          </p>

          <p className="mt-[28px] px-[24px] text-[17px] leading-[26px] font-medium">
            {r.alreadyDisabledTitle}
          </p>

          <ul className="mt-[12px]">
            {disabledComponents.map((component) => {
              const isSelected = activateSelected === component.id
              return (
                <li key={component.id} className="border-b border-line">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setActivateSelected(component.id)}
                    className="flex w-full items-center gap-[16px] px-[24px] py-[18px] text-left active:opacity-70"
                  >
                    <span className="flex h-[56px] w-[40px] shrink-0 items-center justify-center text-ink">
                      <img
                        src={deviceImage(component.kind)}
                        alt=""
                        className="h-[56px] w-[40px] object-contain"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[17px] leading-[22px] font-medium">
                        {component.name}
                      </span>
                      <span className="mt-[2px] block text-[15px] leading-[20px] text-muted">
                        {component.serial} - {component.type}
                      </span>
                    </span>
                    <span
                      className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full border-2 ${
                        isSelected ? 'border-vivid' : 'border-muted'
                      }`}
                    >
                      {isSelected && (
                        <span className="h-[14px] w-[14px] rounded-full bg-vivid" />
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ) : screen === 'manage' ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <img src={renovationImage} alt="" className="w-full shrink-0 object-contain" />

          <p className="mt-[24px] px-[24px] text-[17px] leading-[26px] text-muted">{r.intro}</p>
        </div>
      ) : step === 1 ? (
        <>
          <img src={renovationImage} alt="" className="w-full shrink-0 object-contain" />

          <p className="mt-[24px] px-[24px] text-[17px] leading-[26px] text-muted">{r.intro}</p>

          <div className="flex-1" />
        </>
      ) : step === 2 ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <p className="mt-[20px] px-[24px] text-[17px] leading-[26px] text-muted">
            {r.infoIntro}
          </p>

          <ul className="mt-[28px] flex flex-col gap-[28px] px-[24px]">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex gap-[14px] text-[17px] leading-[26px]">
                <span className="mt-[10px] h-[6px] w-[6px] shrink-0 rounded-full bg-vivid" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="h-[32px]" />
        </div>
      ) : step === 3 ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <p className="mt-[20px] px-[24px] text-[17px] leading-[26px] text-muted">
            {r.endDateIntro}
          </p>

          <p className="mt-[36px] px-[24px] text-[16px] font-medium">{r.endDateTitle}</p>

          <button
            type="button"
            onClick={() => setCalendarOpen(true)}
            aria-haspopup="dialog"
            className="mt-[16px] ml-[24px] flex h-[56px] w-[260px] max-w-[calc(100%-48px)] items-center justify-between rounded-[4px] border border-line bg-card px-[16px] text-left text-[16px] active:opacity-70"
          >
            <span className={formattedEndDate ? 'text-ink' : 'text-muted'}>
              {formattedEndDate ?? r.chooseDate}
            </span>
            <Calendar size={20} strokeWidth={1.7} className="shrink-0 text-muted" />
          </button>
        </div>
      ) : step === 4 ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <p className="mt-[20px] px-[24px] text-[17px] leading-[26px] text-muted">
            {r.selectIntro}
          </p>

          <ul className="mt-[12px]">
            {components.map((component) => {
              const checked = selected.includes(component.id)
              return (
                <li key={component.id} className="border-b border-line">
                  <button
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleComponent(component.id)}
                    className="flex w-full items-center gap-[16px] px-[24px] py-[18px] text-left active:opacity-70"
                  >
                    <span className="flex h-[56px] w-[40px] shrink-0 items-center justify-center text-ink">
                      <img
                        src={deviceImage(component.kind)}
                        alt=""
                        className="h-[56px] w-[40px] object-contain"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[17px] leading-[22px] font-medium">
                        {component.name}
                      </span>
                      <span className="mt-[2px] block text-[15px] leading-[20px] text-muted">
                        {component.serial} - {component.type}
                      </span>
                    </span>
                    <span
                      className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[3px] border ${
                        checked ? 'border-vivid bg-vivid text-white' : 'border-muted bg-card'
                      }`}
                    >
                      {checked && <Check size={18} strokeWidth={2.4} />}
                    </span>
                  </button>
                </li>
              )
            })}
            {/* Unité Centrale : impossible à mettre en rénovation,
                ligne non sélectionnable, sans case à cocher, en fin
                de liste. Nom de pièce générique de la démo et numéro
                de série fictif, aucune unité centrale démo n'existant
                encore dans le projet. */}
            <li className="border-b border-line">
              <div className="flex w-full items-center gap-[16px] px-[24px] py-[18px] text-left">
                <span className="flex h-[56px] w-[40px] shrink-0 items-center justify-center">
                  <img
                    src={centralUnitDeviceImage}
                    alt=""
                    className="h-[56px] w-[40px] object-contain"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[17px] leading-[22px] font-medium">
                    {t.cameras.names.living}
                  </span>
                  <span className="mt-[2px] block text-[15px] leading-[20px] text-muted">
                    {'2UCN 7K4P'} - {r.centralUnitType}
                  </span>
                  <span className="mt-[2px] block text-[15px] leading-[20px] text-muted">
                    {r.centralUnitCannotDisable}
                  </span>
                </span>
              </div>
            </li>
          </ul>
        </div>
      ) : step === 5 ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <h2 className="mt-[48px] px-[24px] text-center text-[20px] leading-[26px] font-medium">
            {r.doneTitle}
          </h2>

          <p className="mt-[20px] px-[24px] text-[17px] leading-[26px]">{r.doneText}</p>

          <div className="mx-[16px] mt-[36px] border-l-[3px] border-vivid bg-card px-[16px] py-[14px] shadow-card">
            <p className="flex items-center gap-[8px] text-[16px] font-medium">
              <Info size={20} strokeWidth={1.7} />
              {r.attentionTitle}
            </p>
            <p className="mt-[8px] text-[15px] leading-[21px] text-muted">
              {r.attentionNoiseText}
            </p>
          </div>
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <p className="mt-[20px] px-[24px] text-[17px] leading-[26px] text-muted">
            {r.disabledIntro}
          </p>

          <p className="mt-[28px] px-[24px] text-[17px] leading-[26px]">
            {r.disabledSelect}
          </p>

          <ul className="mt-[12px]">
            {selectedComponents.map((component) => (
              <li key={component.id} className="border-b border-line">
                <button
                  type="button"
                  // Instructions de démontage selon le type :
                  // portes et fenêtres, VoicePad ou caméra. Pour
                  // le détecteur de fumée et la serrure connectée,
                  // instructions pas encore envoyées par Laurent :
                  // clic inerte en attendant leurs captures.
                  disabled={
                    component.kind === 'smoke' || component.kind === 'lock'
                  }
                  onClick={() => {
                    if (
                      component.kind === 'sensor' ||
                      component.kind === 'camera' ||
                      component.kind === 'voicepad'
                    ) {
                      setDismantlingKind(component.kind)
                      setScreen('dismantling')
                    }
                  }}
                  className="flex w-full items-center gap-[16px] px-[24px] py-[18px] text-left active:opacity-70"
                >
                  <span className="flex h-[56px] w-[40px] shrink-0 items-center justify-center text-ink">
                    <img
                      src={deviceImage(component.kind)}
                      alt=""
                      className="h-[56px] w-[40px] object-contain"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[17px] leading-[22px] font-medium">
                      {component.name}
                    </span>
                    <span className="mt-[2px] block text-[15px] leading-[20px] text-muted">
                      {component.serial} - {component.type}
                    </span>
                  </span>
                  <ChevronRight size={24} strokeWidth={1.7} className="shrink-0 text-vivid" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {screen === 'guide' && step < 3 && (
        <div className="mx-[16px] shrink-0 border-l-[3px] border-vivid bg-card px-[16px] py-[14px] shadow-card">
          <p className="flex items-center gap-[8px] text-[16px] font-medium">
            <Info size={20} strokeWidth={1.7} />
            {r.attentionTitle}
          </p>
          <p className="mt-[8px] text-[15px] leading-[21px] text-muted">{r.attentionText}</p>
        </div>
      )}

      {screen === 'dismantling' ? (
        <button
          type="button"
          onClick={() => setScreen('guide')}
          className="mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
        >
          {t.common.close}
        </button>
      ) : screen === 'manage' ? (
        <div className="flex shrink-0 flex-col px-[16px] pt-[20px] pb-[16px]">
          <button
            type="button"
            onClick={() => {
              // Liste des seuls composants désactivés du mode actif.
              setSelected(renovation?.componentIds ?? [])
              setManageFlow('instructions')
              setStep(6)
              setScreen('guide')
            }}
            className="py-[10px] text-center text-[15px] font-medium tracking-[0.06em] active:opacity-70"
          >
            {r.viewDismantlingInstructions}
          </button>
          <button
            type="button"
            onClick={() => {
              setEndDate(renovation?.endDate ? new Date(renovation.endDate) : null)
              setManageFlow('changeDate')
              setStep(3)
              setScreen('guide')
              // Le calendrier s'ouvre directement, date actuelle
              // présélectionnée, pour modifier la date de fin.
              setCalendarOpen(true)
            }}
            className="mt-[14px] flex h-[56px] items-center justify-center rounded-[4px] border border-line bg-card text-[16px] font-medium tracking-[0.06em] active:opacity-70"
          >
            {r.changeEndDate}
          </button>
          <button
            type="button"
            onClick={() => {
              // Étape 4 avec TOUS les composants de Verilab affichés ;
              // ceux déjà désactivés du mode actif apparaissent cochés,
              // de façon à pouvoir en ajouter d'autres.
              setSelected(renovation?.componentIds ?? [])
              setEndDate(renovation?.endDate ? new Date(renovation.endDate) : null)
              setManageFlow('disableAnother')
              setStep(4)
              setScreen('guide')
            }}
            className="mt-[14px] flex h-[56px] items-center justify-center rounded-[4px] border border-line bg-card text-[16px] font-medium tracking-[0.06em] active:opacity-70"
          >
            {r.disableAnotherComponent}
          </button>
          <button
            type="button"
            onClick={() => {
              // Écran de sélection du composant à activer, aucun
              // composant présélectionné à l'arrivée.
              setActivateSelected(null)
              setScreen('activate')
            }}
            className="mt-[14px] flex h-[56px] items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
          >
            {r.activateComponent}
          </button>
        </div>
      ) : screen === 'activateDone' ? (
        <div className="flex shrink-0 flex-col px-[16px] pt-[8px] pb-[16px]">
          <p className="py-[10px] text-center text-[15px] leading-[21px] text-muted">
            {r.remainingInRenovation.replace('{count}', String(remainingCount))}
          </p>
          {remainingCount > 0 && (
            <button
              type="button"
              onClick={() => {
                // Retour à la sélection, composants encore désactivés.
                setActivateSelected(null)
                setScreen('activate')
              }}
              className="mt-[8px] flex h-[56px] items-center justify-center rounded-[4px] border border-line bg-card text-[16px] font-medium tracking-[0.06em] active:opacity-70"
            >
              {r.reactivateAnotherComponent}
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-[14px] flex h-[56px] items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
          >
            {r.completeLabel}
          </button>
        </div>
      ) : screen === 'activateConnection' ? (
        <button
          type="button"
          onClick={() => {
            // Réactivation réellement appliquée dans le store démo :
            // retrait des composants désactivés, fin du mode si
            // c'était le dernier, nom appliqué pour les capteurs.
            if (activateComponent && renovation) {
              if (activateComponent.kind === 'sensor' && activateName.trim()) {
                renameSensor(
                  activateComponent.id.replace('sensor-', '') as SensorId,
                  activateName.trim(),
                )
              }
              const remainingIds = renovation.componentIds.filter(
                (id) => id !== activateComponent.id,
              )
              activateRenovation(
                remainingIds.length > 0
                  ? { componentIds: remainingIds, endDate: renovation.endDate }
                  : null,
              )
            }
            setScreen('activateDone')
          }}
          className="mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
        >
          {r.next}
        </button>
      ) : screen === 'activateInstall' ? (
        <div className="flex shrink-0 flex-col px-[16px] pt-[8px] pb-[16px]">
          <button
            type="button"
            // Inerte pour le moment, faute de capture de son écran.
            className="py-[10px] text-center text-[15px] font-medium tracking-[0.06em] active:opacity-70"
          >
            {r.needHelp}
          </button>
          <button
            type="button"
            onClick={() => setScreen('activateConnection')}
            className="mt-[8px] flex h-[56px] items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
          >
            {r.next}
          </button>
        </div>
      ) : screen === 'activateLocation' ? (
        <button
          type="button"
          disabled={!activateName.trim()}
          aria-disabled={!activateName.trim()}
          onClick={() => setScreen('activateInstall')}
          className={`mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white ${
            activateName.trim() ? 'active:opacity-80' : 'opacity-40'
          }`}
        >
          {r.next}
        </button>
      ) : screen === 'activate' ? (
        <button
          type="button"
          disabled={!activateSelected}
          aria-disabled={!activateSelected}
          onClick={() => {
            // Écran d'emplacement, champ prérempli avec le nom
            // actuel du composant démo sélectionné.
            setActivateName(activateComponent?.name ?? '')
            setScreen('activateLocation')
          }}
          className={`mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white ${
            activateSelected ? 'active:opacity-80' : 'opacity-40'
          }`}
        >
          {r.activateComponent}
        </button>
      ) : step === 1 ? (
        <button
          type="button"
          onClick={() => setStep(2)}
          className="mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
        >
          {r.start}
        </button>
      ) : step === 2 ? (
        <button
          type="button"
          onClick={() => setStep(3)}
          className="mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
        >
          {r.continueLabel}
        </button>
      ) : step === 3 ? (
        <button
          type="button"
          disabled={!endDate}
          aria-disabled={!endDate}
          onClick={() => {
            if (manageFlow === 'changeDate' && renovation && endDate) {
              // Met à jour la date du mode actif, composants inchangés,
              // puis retour à l'écran d'origine (gestion, ou écran
              // « Mode Rénovation actif » depuis la bannière).
              activateRenovation({
                componentIds: renovation.componentIds,
                endDate: endDate.toISOString(),
              })
              openReturn()
            } else {
              setStep(4)
            }
          }}
          className={`mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white ${
            endDate ? 'active:opacity-80' : 'opacity-40'
          }`}
        >
          {r.next}
        </button>
      ) : step === 4 ? (
        <button
          type="button"
          disabled={selected.length === 0}
          aria-disabled={selected.length === 0}
          onClick={() => setModal('identification')}
          className={`mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white ${
            selected.length > 0 ? 'active:opacity-80' : 'opacity-40'
          }`}
        >
          {r.disableLabel}
        </button>
      ) : step === 5 ? (
        <button
          type="button"
          onClick={() => setReminderOpen(true)}
          className="mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
        >
          {r.next}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            if (manageFlow === 'instructions') {
              // Consultation depuis l'écran de gestion : retour à
              // celui-ci, mode actif inchangé (interprétation).
              openManage()
              return
            }
            // Fin du guide : active le mode rénovation dans le store
            // démo (composants cochés à l'étape 4, date de fin de
            // l'étape 3) et retourne à l'Accueil, où la bannière
            // d'alerte jaune fixe s'affiche. Interprétation à
            // confirmer : Laurent n'a pas précisé l'action exacte
            // de ce SUIVANT.
            activateRenovation({
              componentIds: selected,
              endDate: endDate ? endDate.toISOString() : '',
            })
            navigate('/')
          }}
          className="mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
        >
          {r.next}
        </button>
      )}

      {modal === 'identification' && (
        <IdentificationModal
          onClose={() => setModal('none')}
          onEnterPassword={() => setModal('password')}
          onUseBiometrics={() => {
            setModal('none')
            setStep(5)
          }}
        />
      )}

      {modal === 'password' && (
        <PasswordModal
          onClose={() => setModal('none')}
          onCancel={() => setModal('identification')}
          onContinue={() => {
            setModal('none')
            setStep(5)
          }}
        />
      )}

      {reminderOpen && (
        <ReminderModal
          checked={reminderChecked}
          onToggle={() => setReminderChecked((prev) => !prev)}
          onClose={() => setReminderOpen(false)}
          onUnderstood={() => {
            setReminderOpen(false)
            setStep(6)
          }}
        />
      )}

      {calendarOpen && (
        <EndDateCalendar
          locale={locale}
          selected={endDate}
          onClose={() => setCalendarOpen(false)}
          onSelect={(date) => {
            setEndDate(date)
            setCalendarOpen(false)
          }}
        />
      )}
    </div>
  )
}

/**
 * Calendrier sur mesure de l'étape 3, d'après la capture de Laurent,
 * en mode clair : panneau par-dessus la page assombrie, titre
 * « mois année » centré, flèche suivant à droite, flèche précédent
 * seulement au-delà du mois courant, semaine commençant le lundi,
 * jours passés (aujourd'hui inclus) grisés et non sélectionnables,
 * jours des mois voisins affichés en début/fin de grille. Le choix
 * d'un jour ferme le calendrier ; un clic sur le fond aussi.
 */
function EndDateCalendar({
  locale,
  selected,
  onClose,
  onSelect,
}: {
  locale: string
  selected: Date | null
  onClose: () => void
  onSelect: (date: Date) => void
}) {
  const today = new Date()
  const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1)
  const [viewMonth, setViewMonth] = useState(
    () =>
      selected
        ? new Date(selected.getFullYear(), selected.getMonth(), 1)
        : currentMonth,
  )

  // Premier jour sélectionnable : demain (aujourd'hui est grisé sur la capture).
  const firstSelectable = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)

  const monthTitle = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
  }).format(viewMonth)

  // En-têtes lu/ma/me… (FR) ou ma/di/wo… (NL), semaine du lundi.
  const weekdayFormat = new Intl.DateTimeFormat(locale, { weekday: 'short' })
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    // Le 1er janvier 2024 était un lundi.
    weekdayFormat
      .format(new Date(2024, 0, 1 + i))
      .replace(/[^a-zà-ÿ]/gi, '')
      .slice(0, 2)
      .toLowerCase(),
  )

  const firstOfMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1)
  const offset = (firstOfMonth.getDay() + 6) % 7 // lundi = 0
  const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate()
  const cellCount = Math.ceil((offset + daysInMonth) / 7) * 7
  const days = Array.from(
    { length: cellCount },
    (_, i) =>
      new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1 - offset + i),
  )

  const canGoBack = viewMonth > currentMonth
  const shiftMonth = (delta: number) =>
    setViewMonth(
      (prev) => new Date(prev.getFullYear(), prev.getMonth() + delta, 1),
    )

  const isSameDay = (a: Date, b: Date) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-[16px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={monthTitle}
        className="w-full max-w-[560px] rounded-[8px] bg-card px-[20px] py-[24px] text-ink shadow-card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="grid grid-cols-[40px_1fr_40px] items-center">
          {canGoBack ? (
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              className="flex h-[40px] w-[40px] items-center justify-center active:opacity-70"
            >
              <ChevronLeft size={24} strokeWidth={1.7} />
            </button>
          ) : (
            <span />
          )}
          <p className="text-center text-[17px] font-medium">{monthTitle}</p>
          <button
            type="button"
            onClick={() => shiftMonth(1)}
            className="flex h-[40px] w-[40px] items-center justify-center active:opacity-70"
          >
            <ChevronRight size={24} strokeWidth={1.7} />
          </button>
        </div>

        <div className="mt-[20px] grid grid-cols-7">
          {weekdays.map((weekday) => (
            <p
              key={weekday}
              className="py-[8px] text-center text-[14px] font-medium text-muted"
            >
              {weekday}
            </p>
          ))}
          {days.map((day) => {
            const inMonth = day.getMonth() === viewMonth.getMonth()
            const disabled = day < firstSelectable
            const isSelected = selected !== null && isSameDay(day, selected)
            return (
              <button
                key={day.toISOString()}
                type="button"
                disabled={disabled}
                onClick={() => onSelect(day)}
                className={`mx-auto flex h-[44px] w-[44px] items-center justify-center rounded-full text-[16px] ${
                  isSelected
                    ? 'bg-vivid font-medium text-white'
                    : disabled || !inMonth
                      ? 'text-muted'
                      : 'text-ink active:opacity-70'
                }`}
              >
                {day.getDate()}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/**
 * Modale « Identification » ouverte par DESACTIVER (étape 4), d'après
 * la capture de Laurent, en mode clair : panneau centré par-dessus
 * l'étape 4 assombrie, icônes reconnaissance faciale et empreinte
 * digitale, texte biométrie, bouton rouge « UTILISER LA BIOMÉTRIE »
 * (mène à l'étape 5 : l'écran de saisie du code de vérification
 * n'existe pas encore dans Verilab, faute de capture), bouton bordé
 * « ENTREZ LE MOT DE PASSE » et pied « ANNULER ». ANNULER ou un clic
 * sur le fond assombri ferme la modale et revient à l'étape 4,
 * sélection et date conservées.
 */
function IdentificationModal({
  onClose,
  onEnterPassword,
  onUseBiometrics,
}: {
  onClose: () => void
  onEnterPassword: () => void
  onUseBiometrics: () => void
}) {
  const { t } = useI18n()
  const r = t.renovation

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-[16px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={r.identificationTitle}
        className="w-full max-w-[560px] overflow-hidden rounded-[16px] bg-card text-ink shadow-card"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="border-b border-line px-[24px] py-[20px] text-center text-[17px] font-medium">
          {r.identificationTitle}
        </p>

        <div className="flex items-center justify-center gap-[32px] pt-[36px]">
          <ScanFace size={56} strokeWidth={1.3} />
          <Fingerprint size={56} strokeWidth={1.3} />
        </div>

        <p className="px-[24px] pt-[28px] text-[16px] leading-[24px] text-muted">
          {r.identificationText}
        </p>

        <div className="flex flex-col gap-[14px] px-[24px] pt-[28px] pb-[28px]">
          <button
            type="button"
            onClick={onUseBiometrics}
            className="flex h-[56px] items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
          >
            {r.useBiometrics}
          </button>
          <button
            type="button"
            onClick={onEnterPassword}
            className="flex h-[56px] items-center justify-center rounded-[4px] border border-line bg-card text-[16px] font-medium tracking-[0.06em] active:opacity-70"
          >
            {r.enterPassword}
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full border-t border-line py-[20px] text-center text-[16px] font-medium tracking-[0.06em] active:opacity-70"
        >
          {t.common.cancel}
        </button>
      </div>
    </div>
  )
}

/**
 * Modale « Entrez le mot de passe », ouverte depuis la modale
 * Identification, d'après la capture de Laurent, en mode clair :
 * champ de saisie masqué avec icône œil pour afficher/masquer, pied
 * en deux moitiés ANNULER / CONTINUER. ANNULER revient à la modale
 * Identification ; un clic sur le fond assombri ferme les modales et
 * revient à l'étape 4. CONTINUER est désactivé tant que le champ est
 * vide, activé dès qu'un caractère est saisi, et mène à l'étape 5 :
 * l'écran de saisie du code de vérification n'existe pas encore dans
 * Verilab, faute de capture, et aucun mot de passe attendu n'est
 * vérifié dans la démo. Le mot de passe
 * tapé reste en état local éphémère de cette modale : jamais stocké,
 * jamais envoyé, effacé à la fermeture (démontage du composant).
 */
function PasswordModal({
  onClose,
  onCancel,
  onContinue,
}: {
  onClose: () => void
  onCancel: () => void
  onContinue: () => void
}) {
  const { t } = useI18n()
  const r = t.renovation
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-[16px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={r.passwordTitle}
        className="w-full max-w-[560px] overflow-hidden rounded-[16px] bg-card text-ink shadow-card"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="border-b border-line px-[24px] py-[20px] text-center text-[17px] font-medium">
          {r.passwordTitle}
        </p>

        <p className="px-[24px] pt-[24px] text-[16px] leading-[24px] text-muted">
          {r.passwordIntro}
        </p>

        <div className="relative mx-[24px] mt-[20px] mb-[28px] border-b border-line">
          <input
            type={visible ? 'text' : 'password'}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={r.passwordPlaceholder}
            autoComplete="off"
            className="h-[52px] w-full bg-transparent pr-[44px] text-[16px] text-ink outline-none placeholder:text-muted"
          />
          <button
            type="button"
            onClick={() => setVisible((prev) => !prev)}
            aria-label={r.passwordPlaceholder}
            className="absolute top-1/2 right-0 flex h-[40px] w-[40px] -translate-y-1/2 items-center justify-center text-muted active:opacity-70"
          >
            {visible ? (
              <EyeOff size={22} strokeWidth={1.7} />
            ) : (
              <Eye size={22} strokeWidth={1.7} />
            )}
          </button>
        </div>

        <div className="grid grid-cols-2 border-t border-line">
          <button
            type="button"
            onClick={onCancel}
            className="py-[20px] text-center text-[16px] font-medium tracking-[0.06em] active:opacity-70"
          >
            {t.common.cancel}
          </button>
          <button
            type="button"
            disabled={password.length === 0}
            onClick={onContinue}
            aria-disabled={password.length === 0}
            className={`border-l border-line py-[20px] text-center text-[16px] font-medium tracking-[0.06em] ${
              password.length > 0 ? 'text-vivid active:opacity-70' : 'text-muted'
            }`}
          >
            {r.continueLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * Modale « N'oubliez pas », ouverte par SUIVANT (étape 5), d'après la
 * capture de Laurent, en mode clair : panneau centré par-dessus
 * l'étape 5 assombrie, même illustration qu'à l'étape 1 (fond
 * d'origine sombre, affiché comme un panneau sombre dans la modale
 * claire), texte de rappel, case à cocher « Terminez la
 * désactivation des composants » et pied « J'AI COMPRIS ». La case se
 * coche/décoche au clic sur la case ou le libellé, état coché en
 * fond rouge avec coche blanche, comme à l'étape 4. J'AI COMPRIS est
 * désactivé, gris, tant que la case n'est pas cochée ; activé en
 * rouge dès qu'elle est cochée, il ferme la modale et mène à
 * l'étape 6. Un clic sur le fond assombri ferme la
 * modale et revient à l'étape 5, de façon cohérente avec les modales
 * précédentes ; l'état de la case est conservé pendant la session du
 * guide. Aucun composant n'est réellement désactivé.
 */
function ReminderModal({
  checked,
  onToggle,
  onClose,
  onUnderstood,
}: {
  checked: boolean
  onToggle: () => void
  onClose: () => void
  onUnderstood: () => void
}) {
  const { t } = useI18n()
  const r = t.renovation

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-[16px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={r.reminderTitle}
        className="max-h-full w-full max-w-[560px] overflow-y-auto rounded-[16px] bg-card text-ink shadow-card"
        onClick={(event) => event.stopPropagation()}
      >
        <p className="border-b border-line px-[24px] py-[20px] text-center text-[17px] font-medium">
          {r.reminderTitle}
        </p>

        <img src={renovationImage} alt="" className="w-full object-contain" />

        <p className="px-[24px] pt-[24px] text-[16px] leading-[24px]">{r.reminderText}</p>

        <button
          type="button"
          aria-pressed={checked}
          onClick={onToggle}
          className="flex w-full items-center gap-[14px] px-[24px] pt-[20px] pb-[28px] text-left active:opacity-70"
        >
          <span
            className={`flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[3px] border ${
              checked ? 'border-vivid bg-vivid text-white' : 'border-muted bg-card'
            }`}
          >
            {checked && <Check size={18} strokeWidth={2.4} />}
          </span>
          <span className="text-[16px] leading-[22px]">{r.reminderCheckbox}</span>
        </button>

        <button
          type="button"
          disabled={!checked}
          aria-disabled={!checked}
          onClick={onUnderstood}
          className={`w-full border-t border-line py-[20px] text-center text-[16px] font-medium tracking-[0.06em] ${
            checked ? 'text-vivid active:opacity-70' : 'text-muted'
          }`}
        >
          {r.understood}
        </button>
      </div>
    </div>
  )
}
