import { useState } from 'react'
import { Link } from 'react-router'
import worksImage from '../assets/features-works.jpg'
import { useI18n } from '../i18n/I18nProvider'

/**
 * Works with Verisure — Onboarding, d'après la capture de l'app d'origine.
 * Étape 1 sur 3, exacte : en-tête sombre (ANNULER / Works with Verisure /
 * Onboarding / SUIVANT), points de progression, illustration sur fond blanc,
 * titre, texte et bouton rouge « LIER UN NOUVEAU COMPTE ».
 * La page est sous AppShell : la barre de navigation du bas est celle de
 * l'app, et la route /plus/... rend l'onglet Plus actif, comme sur la capture.
 *
 * Étapes 2 et 3 : leur contenu n'a pas été fourni (aucune capture), donc
 * rien n'est inventé. SUIVANT avance seulement l'indicateur d'étape et
 * affiche un message indiquant que les étapes suivantes seront ajoutées
 * quand leurs captures seront disponibles ; on peut revenir à l'étape 1
 * en touchant le premier point. « LIER UN NOUVEAU COMPTE » est inerte
 * dans la démo, comme les autres éléments non branchés de l'app.
 */
export function WorksWithOnboarding() {
  const { t } = useI18n()
  const w = t.worksWithOnboarding
  const [step, setStep] = useState(1)

  return (
    <div className="flex min-h-full flex-col bg-black text-white">
      <header className="pt-safe border-b border-white/10 bg-[#1f1f1f]">
        <div className="grid h-[72px] grid-cols-[1fr_auto_1fr] items-center px-[16px]">
          <Link to="/" className="text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70">
            {t.common.cancel}
          </Link>
          <div className="text-center">
            <p className="text-[17px] leading-[20px]">{w.title}</p>
            <h1 className="text-[24px] leading-[28px] font-bold">{w.onboarding}</h1>
          </div>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            disabled={step === 3}
            className="justify-self-end text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70 disabled:opacity-40"
          >
            {w.next}
          </button>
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
            <span className={`block h-[10px] w-[10px] rounded-full ${n === step ? 'bg-vivid' : 'bg-[#3a3a3a]'}`} />
          </button>
        ))}
      </div>

      {step === 1 ? (
        <div className="flex-1">
          <div className="bg-white px-[16px] py-[8px]">
            <img src={worksImage} alt="" className="mx-auto h-[320px] w-full object-contain" />
          </div>
          <h2 className="mt-[28px] px-[24px] text-center text-[22px] leading-[28px] font-bold">{w.heading}</h2>
          <p className="mt-[16px] px-[24px] text-center text-[17px] leading-[26px] text-[#d9d9d9]">{w.intro}</p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center px-[32px] py-[48px] text-center">
          <h2 className="text-[22px] leading-[28px] font-bold">{w.stepOf(step)}</h2>
          <p className="mt-[16px] text-[17px] leading-[26px] text-[#d9d9d9]">{w.pending}</p>
        </div>
      )}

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
