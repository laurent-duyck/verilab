import { useState } from 'react'
import { Link } from 'react-router'
import { ChevronLeft } from 'lucide-react'
import step1Image from '../assets/works-onboarding-step1.svg'
import step2Image from '../assets/works-onboarding-step2.svg'
import step3Image from '../assets/works-onboarding-step3.svg'
import arloLogo from '../assets/works-partner-arlo.svg'
import lifxLogo from '../assets/works-partner-lifx.svg'
import nukiLogo from '../assets/works-partner-nuki.svg'
import hueLogo from '../assets/works-partner-hue.svg'
import wizLogo from '../assets/works-partner-wiz.svg'
import yaleLogo from '../assets/works-partner-yale.svg'
import { useI18n } from '../i18n/I18nProvider'

/**
 * Works with Verisure — Onboarding, d'après les captures de l'app d'origine.
 * 3 étapes exactes, en mode clair : en-tête claire, points de progression,
 * illustration, titre, texte et bouton rouge « LIER UN NOUVEAU COMPTE ».
 * La page est sous AppShell : la barre de navigation du bas est celle de
 * l'app, et la route /plus/... rend l'onglet Plus actif, comme sur les captures.
 *
 * Navigation : étape 1, ANNULER retourne à l'accueil et SUIVANT va à l'étape 2 ;
 * étapes 2 et 3, RETOUR revient à l'étape précédente et SUIVANT avance ; à
 * l'étape 3, J'AI COMPRIS retourne à l'accueil (fin de l'onboarding).
 * Les points de progression sont aussi cliquables pour naviguer entre les étapes.
 *
 * Illustrations : les trois images sont les recadrages exacts des captures
 * envoyées par Laurent (étape 1 : logos NUKI / Hue / LIFX / Yale ; étape 2 :
 * téléphone Verisure avec les horaires des routines ; étape 3 : contrôle
 * à distance dans un train). Chaque fichier .svg embarque le JPEG recadré
 * en data URI : le connecteur GitHub de Muse ne peut envoyer que du texte
 * (un contenu binaire serait stocké tel quel et illisible), donc les .jpg
 * n'ont pas pu être poussés directement. Les visuels affichés sont pixel
 * pour pixel ceux des captures ; pour revenir à des .jpg, il suffit de
 * déposer les fichiers works-onboarding-step1/2/3.jpg dans src/assets et
 * de changer les imports ci-dessus.
 *
 * « LIER UN NOUVEAU COMPTE » ouvre l'écran de liaison de compte, d'après la
 * capture envoyée par Laurent : chevron retour rouge, titre « Works with
 * Verisure », grille 2 colonnes de cartes partenaires (Caméras Arlo avec
 * badge vert « Lié », Lifx, Nuki, Philips Hue, WiZ, Yale) et lien
 * « DÉCLARATION DE CONFIDENTIALITÉ » en bas. L'écran est un calque plein
 * écran dans cette page : il recouvre la barre de navigation du bas, comme
 * sur la capture, et le chevron retour revient à l'étape d'onboarding d'où
 * l'on vient, l'étape étant conservée dans l'état de la page. Les logos
 * sont recadrés exactement de la capture, détourés pour le mode clair
 * (blanc inversé en foncé, couleurs préservées, fond transparent) et
 * embarqués en .svg data URI comme les illustrations. Le clic sur une
 * carte partenaire et sur la déclaration de confidentialité est inerte,
 * faute de captures des écrans suivants.
 */
export function WorksWithOnboarding() {
  const { t } = useI18n()
  const w = t.worksWithOnboarding
  const [step, setStep] = useState(1)
  const [showPartners, setShowPartners] = useState(false)

  const partners = [
    { logo: arloLogo, name: w.partnerArlo, linked: true },
    { logo: lifxLogo, name: w.partnerLifx, linked: false },
    { logo: nukiLogo, name: w.partnerNuki, linked: false },
    { logo: hueLogo, name: w.partnerHue, linked: false },
    { logo: wizLogo, name: w.partnerWiz, linked: false },
    { logo: yaleLogo, name: w.partnerYale, linked: false },
  ]

  if (showPartners) {
    return (
      <div className="fixed inset-0 z-50 mx-auto flex max-w-[600px] flex-col overflow-y-auto bg-bg text-ink">
        <header className="pt-safe">
          <button
            type="button"
            aria-label={t.common.back}
            onClick={() => setShowPartners(false)}
            className="flex h-[48px] items-center px-[12px] text-vivid active:opacity-70"
          >
            <ChevronLeft size={28} strokeWidth={2.2} />
          </button>
        </header>

        <h1 className="px-[16px] text-[24px] leading-[30px] font-medium">{w.partnersTitle}</h1>

        <div className="grid grid-cols-2 gap-[8px] px-[8px] pt-[16px]">
          {partners.map((partner) => (
            <button
              key={partner.name}
              type="button"
              aria-disabled="true"
              className="relative flex aspect-[483/520] flex-col items-center rounded-[14px] border border-line bg-card px-[12px] pt-[16px] pb-[20px]"
            >
              {partner.linked && (
                <span className="absolute top-[10px] right-[10px] rounded-full bg-[#1a9e4b] px-[10px] py-[3px] text-[13px] leading-[16px] font-medium text-white">
                  {w.linked}
                </span>
              )}
              <span className="flex flex-1 items-center justify-center">
                <img src={partner.logo} alt="" className="max-h-[96px] w-auto max-w-full object-contain" />
              </span>
              <span className="text-center text-[17px] leading-[22px]">{partner.name}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          aria-disabled="true"
          className="mt-[28px] mb-[32px] self-center px-[16px] text-center text-[15px] leading-[20px] font-medium tracking-[0.04em] text-vivid"
        >
          {w.privacyStatement}
        </button>
      </div>
    )
  }

  const stepContent =
    step === 1
      ? { image: step1Image, heading: w.heading, intro: w.intro }
      : step === 2
        ? { image: step2Image, heading: w.heading2, intro: w.intro2 }
        : { image: step3Image, heading: w.heading3, intro: w.intro3 }

  return (
    <div className="flex min-h-full flex-col bg-bg text-ink">
      <header className="pt-safe border-b border-line bg-card">
        <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center px-[16px]">
          {step === 1 ? (
            <Link to="/" className="text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70">
              {t.common.cancel}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="justify-self-start text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70"
            >
              {w.back}
            </button>
          )}
          <div className="text-center">
            <p className="text-[17px] leading-[20px]">{w.title}</p>
            <h1 className="text-[24px] leading-[28px] font-bold">{w.onboarding}</h1>
          </div>
          {step === 3 ? (
            <Link
              to="/"
              className="justify-self-end text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70"
            >
              {w.understood}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(3, s + 1))}
              className="justify-self-end text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70"
            >
              {w.next}
            </button>
          )}
        </div>
      </header>

      <div className="flex justify-center gap-[12px] py-[18px]" role="group" aria-label={w.onboarding}>
        {[1, 2, 3].map((n) => (
          <button
            key={n}
            type="button"
            aria-label={w.stepOf(n)}
            aria-current={n === step}
            onClick={() => setStep(n)}
            className="p-[4px]"
          >
            <span className={`block h-[10px] w-[10px] rounded-full ${n === step ? 'bg-vivid' : 'bg-line'}`} />
          </button>
        ))}
      </div>

      <div className="flex-1">
        <div className="bg-card px-[16px] py-[8px]">
          <img src={stepContent.image} alt="" className="mx-auto h-[320px] w-full object-contain" />
        </div>
        <h2 className="mt-[28px] px-[24px] text-center text-[22px] leading-[28px] font-bold">{stepContent.heading}</h2>
        <p className="mt-[16px] px-[24px] text-center text-[17px] leading-[26px] text-muted">{stepContent.intro}</p>
      </div>

      <button
        type="button"
        onClick={() => setShowPartners(true)}
        className="mx-[16px] mt-[32px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
      >
        {w.linkAccount}
      </button>
    </div>
  )
}
