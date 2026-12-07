import { createI18n } from 'vue-i18n'
import en from './locales/en'
import zhCN from './locales/zh-CN'
import vi from './locales/vi'

const savedLang = localStorage.getItem('babala-lang') || 'en'

export const i18n = createI18n({
  legacy: false,
  locale: savedLang,
  fallbackLocale: 'en',
  messages: { en, 'zh-CN': zhCN, vi },
})

export const availableLocales = [
  { key: 'en', label: 'English' },
  { key: 'zh-CN', label: '中文' },
  { key: 'vi', label: 'Tiếng Việt' },
] as const

export function setLocale(locale: string) {
  ;(i18n.global.locale as any).value = locale
  localStorage.setItem('babala-lang', locale)
}
