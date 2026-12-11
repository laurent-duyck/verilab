import { useState } from 'react'
import { Link } from 'react-router'
import { Smartphone } from 'lucide-react'
import worksImage from '../assets/features-works.jpg'
import routinesImage from '../assets/features-routines.jpg'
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
 * Illustrations : étape 1, l'image features-works.jpg du dépôt ; étape 2,
 * l'image features-routines.jpg du dépôt (routines : horloge, calendrier,
 * serrure, ampoule). Aucune image du dépôt ne montre le contrôle à distance
 * en déplacement de l'étape 3, donc un panneau neutre avec une icône
 * Smartphone est utilisé à la place ; les illustrations exactes des captures
 * ne sont pas dans le dépôt. « LIER UN NOUVEAU COMPTE » est inerte dans la
 * démo, comme les autres éléments non branchés de l'app.
 */
export function WorksWithOnboarding() {
  const { t } = useI18n()
  const w = t.worksWithOnboarding
  const [step, setStep] = useState(1)

  const stepContent =
    step === 1
      ? { image: worksImage, heading: w.heading, intro: w.intro }
      : step === 2
        ? { image: routinesImage, heading: w.heading2, intro: w.intro2 }
        : { image: null, heading: w.heading3, intro: w.intro3 }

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
          {stepContent.image ? (
            <img src={stepContent.image} alt="" className="mx-auto h-[320px] w-full object-contain" />
          ) : (
            <div className="flex h-[320px] items-center justify-center">
              <span className="flex h-[168px] w-[168px] items-center justify-center rounded-full bg-bg text-vivid">
                <Smartphone className="h-[80px] w-[80px]" strokeWidth={1.5} />
              </span>
            </div>
          )}
        </div>
        <h2 className="mt-[28px] px-[24px] text-center text-[22px] leading-[28px] font-bold">{stepContent.heading}</h2>
        <p className="mt-[16px] px-[24px] text-center text-[17px] leading-[26px] text-muted">{stepContent.intro}</p>
      </div>

      <button
        type="button"
        aria-disabled="true"
        className="mx-[16px] mt-[32px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white"
      >
        {w.linkAccount}
      </button>
    </div>
  )
}
