import { useState } from 'react'
import { Link } from 'react-router'
import { MapPin } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'

function HomeIcon() {
  return (
    <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} strokeLinejoin="round">
      <path d="M7 3.5h3.5V6" />
      <path d="M3 10.5 6 6h12l3 4.5" />
      <path d="M2.5 10.5h19" />
      <path d="M4 10.5v10h16v-10" />
      <rect x={6.5} y={13.5} width={4} height={7} />
      <rect x={12.5} y={13.5} width={5} height={4} />
      <path d="M15 13.5v4" />
    </svg>
  )
}

/**
 * Choix du lieu de l'urgence, puis dernière étape avant l'envoi du SOS.
 * Adresse du domicile : écran « Pouvons-nous vous appeler… », boutons OUI / NON
 * inertes faute de captures des écrans suivants. Autre localisation : modale de
 * confirmation, ENVOYER SOS inerte. Aucun SOS réel n'est envoyé dans la démo.
 */
export function Sos() {
  const { t } = useI18n()
  const [step, setStep] = useState<'location' | 'final'>('location')
  const [showConfirm, setShowConfirm] = useState(false)

  if (step === 'final') {
    return (
      <div className="pt-safe pb-safe mx-auto flex h-dvh max-w-[600px] flex-col bg-card">
        <div className="flex h-[58px] shrink-0 items-end px-[14px] pb-[13px]">
          <button
            type="button"
            onClick={() => setStep('location')}
            className="text-[14px] font-medium tracking-[0.01em] text-brand"
          >
            {t.common.cancel}
          </button>
        </div>
        <div className="flex-1" />
        <div className="flex flex-col items-center px-[14px] text-center">
          <h1 className="text-[16px] font-bold text-muted">{t.sos.lastStep}</h1>
          <p className="mt-[8px] text-[16px] leading-[21px] text-muted">{t.sos.cancelHint}</p>
          <h2 className="mt-[16px] text-[28px] leading-[34px] font-bold text-ink">{t.sos.canWeCall}</h2>
          <div className="mt-[22px] flex w-full flex-col gap-[8px]">
            <button
              type="button"
              className="flex h-[66px] items-center justify-center rounded-[4px] border border-line px-[14px] text-[15px] font-medium tracking-[0.04em] text-brand"
            >
              {t.sos.yesCallMe}
            </button>
            <button
              type="button"
              className="flex h-[66px] items-center justify-center rounded-[4px] border border-line px-[14px] text-[15px] font-medium tracking-[0.04em] text-brand"
            >
              {t.sos.noNotSafe}
            </button>
          </div>
          <p className="mt-[26px] text-[16px] font-bold text-ink">{t.sos.notSafeToCall}</p>
          <p className="mt-[4px] px-[10px] text-[16px] leading-[22px] text-muted">{t.sos.silentListen}</p>
        </div>
        <div className="flex-[1.4]" />
      </div>
    )
  }

  const options = [
    { label: t.sos.address, icon: <HomeIcon />, onClick: () => setStep('final') },
    { label: t.sos.otherLocation, icon: <MapPin size={20} strokeWidth={1.5} />, onClick: () => setShowConfirm(true) },
  ]
  return (
    <div className="pt-safe pb-safe relative mx-auto flex h-dvh max-w-[600px] flex-col bg-card">
      <div className="flex h-[58px] shrink-0 items-end px-[14px] pb-[13px]">
        <Link to="/" replace className="text-[14px] font-medium tracking-[0.01em] text-brand">
          {t.common.cancel}
        </Link>
      </div>
      <div className="flex-1" />
      <div className="flex flex-col items-center px-[14px] text-center">
        <h1 className="text-[16px] font-medium text-muted">{t.sos.twoSteps}</h1>
        <p className="mt-[8px] text-[16px] leading-[21px] text-muted">{t.sos.cancelHint}</p>
        <h2 className="mt-[16px] text-[24px] font-medium text-ink">{t.sos.where}</h2>
        <ul className="mt-[22px] flex w-full flex-col gap-[14px]">
          {options.map(({ label, icon, onClick }) => (
            <li key={label}>
              <button
                type="button"
                onClick={onClick}
                className="flex h-[49px] w-full items-center rounded-[4px] border-2 border-line text-left text-ink"
              >
                <span className="flex w-[66px] shrink-0 justify-center">{icon}</span>
                <span className="text-[16px]">{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex-1" />
      {showConfirm && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/60 px-[14px]">
          <div className="w-full max-w-[440px] rounded-[10px] bg-card text-center shadow-xl">
            <h2 className="px-[20px] pt-[22px] pb-[18px] text-[17px] leading-[23px] font-bold text-ink">
              {t.sos.lastStep}
            </h2>
            <div className="h-px w-full bg-line" />
            <p className="px-[20px] py-[20px] text-[16px] leading-[22px] text-ink">{t.sos.confirmQuestion}</p>
            <div className="h-px w-full bg-line" />
            <div className="flex">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="flex h-[56px] flex-1 items-center justify-center text-[15px] font-medium tracking-[0.04em] text-ink"
              >
                {t.common.cancel}
              </button>
              <div className="w-px bg-line" />
              <button
                type="button"
                className="flex h-[56px] flex-1 items-center justify-center text-[15px] font-medium tracking-[0.04em] text-brand"
              >
                {t.sos.sendSos}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
