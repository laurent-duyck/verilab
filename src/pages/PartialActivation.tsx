import { useState } from 'react'
import { useNavigate } from 'react-router'
import { CircleHelp } from 'lucide-react'
import { useI18n } from '../i18n/I18nProvider'
import { useDemo } from '../store/demoStore'
import { CAMERAS, type CameraId, type SensorId } from '../store/seed'
import { ShieldHalf } from '../components/icons/Shields'

/**
 * Support — Paramètres d'activation partielle, d'après la capture de
 * l'app d'origine envoyée par Laurent, converti en mode clair comme le
 * reste du projet. Plein écran, sans barre de navigation du bas.
 *
 * La liste affiche les capteurs d'ouverture portes et fenêtres de la
 * démo Verilab (mêmes noms que dans le reste de l'app, noms
 * personnalisés compris), tous actifs par défaut, puis les caméras
 * démo (salon, cuisine, jardin), désactivées par défaut : le texte
 * de la page suggère d'activer les détecteurs protégeant les portes
 * et fenêtres extérieures et de désactiver tous les autres
 * dispositifs. Chaque
 * interrupteur active ou non le composant pendant l'activation
 * partielle. SAUVEGARDER est grisé tant qu'aucun interrupteur n'a
 * changé ; il enregistre alors la sélection dans le store démo (en
 * mémoire seulement) et revient à Support. ANNULER revient à Support
 * sans enregistrer. L'icône point d'interrogation est inerte, faute
 * de capture de son écran d'aide.
 */
export function PartialActivation() {
  const { t } = useI18n()
  const { sensors, sensorNames, partialActivation, setPartialActivation } = useDemo()
  const navigate = useNavigate()
  const [activeSensors, setActiveSensors] = useState<SensorId[]>(partialActivation.sensors)
  const [activeCameras, setActiveCameras] = useState<CameraId[]>(partialActivation.cameras)

  const dirty =
    activeSensors.length !== partialActivation.sensors.length ||
    activeSensors.some((id) => !partialActivation.sensors.includes(id)) ||
    activeCameras.length !== partialActivation.cameras.length ||
    activeCameras.some((id) => !partialActivation.cameras.includes(id))

  const toggleSensor = (id: SensorId) =>
    setActiveSensors((current) =>
      current.includes(id) ? current.filter((other) => other !== id) : [...current, id],
    )

  const toggleCamera = (id: CameraId) =>
    setActiveCameras((current) =>
      current.includes(id) ? current.filter((other) => other !== id) : [...current, id],
    )

  const save = () => {
    setPartialActivation({ sensors: activeSensors, cameras: activeCameras })
    navigate('/support')
  }

  return (
    <div className="pt-safe pb-safe mx-auto flex h-dvh max-w-[600px] flex-col bg-bg text-ink">
      <header className="border-b border-line px-[16px] py-[14px]">
        <h1 className="text-center text-[17px] leading-[22px] font-medium">
          {t.partialActivation.title}
        </h1>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="px-[16px] pt-[18px]">
          <div className="flex items-start gap-[12px]">
            <span className="mt-[2px] shrink-0">
              <ShieldHalf size={26} />
            </span>
            <h2 className="flex-1 text-[16px] leading-[21px] font-medium">
              {t.partialActivation.sectionTitle}
            </h2>
            {/* Inerte : écran d'aide pas encore fourni. */}
            <span className="mt-[2px] shrink-0 text-ink" aria-hidden="true">
              <CircleHelp size={24} strokeWidth={1.7} />
            </span>
          </div>
          <p className="mt-[16px] text-[15px] leading-[21px] text-muted">
            {t.partialActivation.intro}
          </p>
          <p className="mt-[18px] text-[15px] leading-[21px] text-muted">
            {t.partialActivation.freeMove}
          </p>
        </div>

        <ul className="mt-[22px] border-t border-line">
          {sensors.map((sensor) => {
            const isActive = activeSensors.includes(sensor.id)
            const name = sensorNames[sensor.id] ?? t.doorsWindows.sensors[sensor.id]
            return (
              <li
                key={sensor.id}
                className="flex items-center gap-[12px] border-b border-line px-[16px] py-[13px]"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[16px] leading-[20px] font-medium">
                    {t.renovation.sensorType}
                  </p>
                  <p className="mt-[2px] text-[14px] leading-[18px] text-muted">{name}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isActive}
                  aria-label={`${t.renovation.sensorType} — ${name}`}
                  onClick={() => toggleSensor(sensor.id)}
                  className={`relative h-[32px] w-[52px] shrink-0 rounded-full transition-colors ${
                    isActive ? 'bg-[#16a34a]' : 'bg-line'
                  }`}
                >
                  <span
                    className={`absolute top-[2px] h-[28px] w-[28px] rounded-full bg-card shadow-card transition-all ${
                      isActive ? 'left-[22px]' : 'left-[2px]'
                    }`}
                  />
                </button>
              </li>
            )
          })}
          {CAMERAS.map((cameraId) => {
            const isActive = activeCameras.includes(cameraId)
            const name = t.cameras.names[cameraId]
            return (
              <li
                key={`camera-${cameraId}`}
                className="flex items-center gap-[12px] border-b border-line px-[16px] py-[13px]"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[16px] leading-[20px] font-medium">
                    {t.renovation.cameraType}
                  </p>
                  <p className="mt-[2px] text-[14px] leading-[18px] text-muted">{name}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isActive}
                  aria-label={`${t.renovation.cameraType} — ${name}`}
                  onClick={() => toggleCamera(cameraId)}
                  className={`relative h-[32px] w-[52px] shrink-0 rounded-full transition-colors ${
                    isActive ? 'bg-[#16a34a]' : 'bg-line'
                  }`}
                >
                  <span
                    className={`absolute top-[2px] h-[28px] w-[28px] rounded-full bg-card shadow-card transition-all ${
                      isActive ? 'left-[22px]' : 'left-[2px]'
                    }`}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <footer className="flex border-t border-line bg-card">
        <button
          type="button"
          onClick={() => navigate('/support')}
          className="flex-1 py-[16px] text-center text-[15px] font-medium tracking-wide active:bg-bg"
        >
          {t.common.cancel}
        </button>
        <button
          type="button"
          disabled={!dirty}
          onClick={save}
          className={`flex-1 border-l border-line py-[16px] text-center text-[15px] font-medium tracking-wide ${
            dirty ? 'text-vivid active:bg-bg' : 'text-muted'
          }`}
        >
          {t.partialActivation.save}
        </button>
      </footer>
    </div>
  )
}
