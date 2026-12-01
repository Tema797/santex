/**
 * Тонка абстракція над аналітикою.
 * Події штовхаються у window.dataLayer (Google Tag Manager) і, якщо підключено,
 * у gtag (GA4). Жодних залежностей: поки тег не вставлено — події просто
 * накопичуються в dataLayer / логуються в dev-консоль.
 *
 * Підключення (пізніше): додати у index.html GTM або GA4 snippet —
 * і всі ці події одразу запрацюють без змін у коді.
 */
export function track(event, params = {}) {
  if (typeof window === 'undefined') return

  // Google Tag Manager
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...params })

  // GA4 (якщо підключено напряму)
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params)
  }

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.debug('[analytics]', event, params)
  }
}

/**
 * Підключення Google Analytics 4.
 * ID (G-XXXXXXXXXX) задається в Netlify → Environment variables → VITE_GA_ID.
 * Без ID нічого не завантажується.
 */
export function initAnalytics() {
  const id = import.meta.env.VITE_GA_ID
  if (typeof window === 'undefined' || !id || !/^G-[A-Z0-9]+$/.test(id)) return

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id)

  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  document.head.appendChild(s)
}
