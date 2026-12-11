/**
 * Mesure d'audience Umami (sans cookies, donc sans bannière de consentement).
 *
 * Le script n'est chargé que si :
 * - le build est un build de production (`npm run build`), et
 * - l'ID de site Umami est fourni via VITE_UMAMI_WEBSITE_ID (défini par le
 *   workflow GitHub Pages à partir de la variable de dépôt UMAMI_WEBSITE_ID), et
 * - la page n'est pas servie en local (localhost, 127.0.0.1…).
 *
 * Umami suit tout seul les changements d'écran de react-router (history.pushState).
 */
const UMAMI_SCRIPT_URL = 'https://cloud.umami.is/script.js'

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', '::1'])

export function initAnalytics() {
  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID
  if (!import.meta.env.PROD || !websiteId) return
  if (LOCAL_HOSTS.has(window.location.hostname)) return

  const script = document.createElement('script')
  script.defer = true
  script.src = UMAMI_SCRIPT_URL
  script.dataset.websiteId = websiteId
  document.head.appendChild(script)
}
