import { useState } from 'react'
import { Link } from 'react-router'
import { Info } from 'lucide-react'
import renovationImage from '../assets/support-renovation.svg'
import { useI18n } from '../i18n/I18nProvider'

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
 *
 * La page est plein écran, hors AppShell : les captures ne montrent pas
 * la barre de navigation du bas. FERMER retourne à l'onglet Support,
 * DÉMARRER mène à l'étape 2, RETOUR revient à l'étape 1. « CONTINUER »
 * est inerte dans la démo, faute de capture de l'étape suivante du guide.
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
  const [step, setStep] = useState<1 | 2>(1)
  const bullets = [r.bullet1, r.bullet2, r.bullet3, r.bullet4]

  return (
    <div className="pt-safe pb-safe mx-auto flex h-dvh max-w-[600px] flex-col bg-bg text-ink">
      <header className="border-b border-line bg-card">
        <div className="grid h-[56px] grid-cols-[1fr_auto_1fr] items-center px-[16px]">
          {step === 2 ? (
            <button
              type="button"
              onClick={() => setStep(1)}
              className="justify-self-start text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70"
            >
              {r.back}
            </button>
          ) : (
            <span />
          )}
          <h1 className="text-center text-[17px] leading-[20px] font-medium">{r.title}</h1>
          <Link
            to="/support"
            className="justify-self-end text-[16px] font-medium tracking-[0.02em] text-vivid active:opacity-70"
          >
            {t.common.close}
          </Link>
        </div>
        {step === 2 && (
          <div className="h-[3px] bg-line">
            <div className="h-full w-[10%] bg-vivid" />
          </div>
        )}
      </header>

      <p className="border-b border-line bg-card px-[16px] py-[14px] text-center text-[16px] font-medium">
        {step === 1 ? r.subtitle : r.infoTitle}
      </p>

      {step === 1 ? (
        <>
          <img src={renovationImage} alt="" className="w-full shrink-0 object-contain" />

          <p className="mt-[24px] px-[24px] text-[17px] leading-[26px] text-muted">{r.intro}</p>

          <div className="flex-1" />
        </>
      ) : (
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
      )}

      <div className="mx-[16px] shrink-0 border-l-[3px] border-vivid bg-card px-[16px] py-[14px] shadow-card">
        <p className="flex items-center gap-[8px] text-[16px] font-medium">
          <Info size={20} strokeWidth={1.7} />
          {r.attentionTitle}
        </p>
        <p className="mt-[8px] text-[15px] leading-[21px] text-muted">{r.attentionText}</p>
      </div>

      {step === 1 ? (
        <button
          type="button"
          onClick={() => setStep(2)}
          className="mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white active:opacity-80"
        >
          {r.start}
        </button>
      ) : (
        <button
          type="button"
          aria-disabled="true"
          className="mx-[16px] mt-[16px] mb-[16px] flex h-[56px] shrink-0 items-center justify-center rounded-[4px] bg-vivid text-[16px] font-medium tracking-[0.06em] text-white"
        >
          {r.continueLabel}
        </button>
      )}
    </div>
  )
}
