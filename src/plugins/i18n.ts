import { createI18n } from 'vue-i18n'
import enMessages from '@/locales/en-US'
import zhMessages from '@/locales/zh-CN'

// 类型定义
type MessageSchema = typeof enMessages
// let SUPPORT_LOCALES = ['zh-CN', 'en-US'] as const
let SUPPORT_LOCALES = ['zh-CN', 'en-US']
export type SupportedLocale = (typeof SUPPORT_LOCALES)[number]

export function getLocaleList(languageList: string[]) {
  if (!languageList?.length) return
  SUPPORT_LOCALES = languageList
}
function getBrowserLocale(): SupportedLocale {
  const lang = navigator.language
  return lang === 'zh-CN' ? 'zh-CN' : 'en-US'
}

const i18n = createI18n<[MessageSchema], SupportedLocale>({
  legacy: false,
  globalInjection: true,
  locale: localStorage.getItem('locale') || getBrowserLocale(),
  fallbackLocale: 'en-US',
  messages: {
    'zh-CN': zhMessages,
    'en-US': enMessages,
  },
  datetimeFormats: {
    'zh-CN': {
      short: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }, // → "2025年12月10日"
    },
    'en-US': {
      short: {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }, // → "Dec 10, 2025"
    },
  },
})

export { i18n, SUPPORT_LOCALES }
// 提供一个获取当前语言的函数（非响应式，但安全）
export const getCurrentLanguage = (): SupportedLocale => {
  const locale = i18n.global.locale as unknown as Ref<SupportedLocale>
  return locale.value
}
