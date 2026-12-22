// Telegram: надійно працює посилання за username. Впишіть свій username БЕЗ @
// (Telegram → Налаштування → Ім'я користувача), наприклад 'santex_master'.
// Поки порожньо — посилання йде за номером телефону: воно відкриє чат лише якщо цей номер
// є в Telegram і в приватності дозволено пошук за номером.
const telegramUsername = ''

// Номер майстра — ЄДИНЕ місце. Формат: 380 + 9 цифр, без плюса і пробілів.
// Для тесту можна тимчасово вписати свій номер, а потім повернути робочий.
const phoneDigits = '380636860505'

export const site = {
  brand: 'Сантех Майстер',
  phone: `+${phoneDigits}`,
  phoneHref: `tel:+${phoneDigits}`,
  email: 'santexmayster@gmail.com',
  emailHref: 'mailto:santexmayster@gmail.com',
  // Viber: на телефоні — з %2B, у десктопному Viber — без плюса
  viber: `viber://chat?number=%2B${phoneDigits}`,
  viberDesktop: `viber://chat?number=${phoneDigits}`,
  telegram: telegramUsername ? `https://t.me/${telegramUsername}` : `https://t.me/+${phoneDigits}`,
}

// Де працює майстер (для блоку «Де працюємо» і даних для Google)
export const areas = [
  'Київ',
  'Ірпінь',
  'Буча',
  'Гостомель',
  'Вишгород',
  'Бровари',
  'Бориспіль',
  'Вишневе',
  'Боярка',
  'Софіївська Борщагівка',
  'Петропавлівська Борщагівка',
  'Коцюбинське',
]

export const hours = 'щодня з 8:00 до 20:00'

export const nav = [
  { label: 'Головна', href: '#home' },
  { label: 'Послуги', href: '#services' },
  { label: 'Ціни', href: '#pricing' },
  { label: 'Про мене', href: '#about' },
  { label: 'Мої роботи', href: '#works' },
  { label: 'Контакти', href: '#contacts' },
]
