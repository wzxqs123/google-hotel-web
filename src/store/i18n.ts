import { ref } from 'vue'
import { defineStore } from 'pinia'
import { LanguageSelectorVo } from '@/composable/language-currency/type.d'
import { getLocaleList } from '@/plugins/i18n'

// export interface CurrencyListVo {
//   country: string
//   value: string
//   label: string
//   symbol: string
// }
export const useI18nStore = defineStore('I18n', () => {
  const languageList = ref<LanguageSelectorVo[]>([])
  // const currencyList = ref<CurrencyListVo[]>([])
  const languageObj = ref<Record<string, LanguageSelectorVo>>({})

  const setLanguageList = (list: LanguageSelectorVo[]) => {
    languageList.value = { ...list }
    getLocaleList(list.map((item) => item.languageCode))
  }
  const setLanguageObj = (list: LanguageSelectorVo[]) => {
    languageObj.value = list.reduce((acc: Record<string, any>, cur) => {
      acc[cur.languageCode] = cur
      return acc
    }, {})
  }
  // const setCurrencyList = (list: CurrencyListVo[]) => {
  //   currencyList.value = { ...list }
  // }
  return {
    languageList,
    languageObj,
    setLanguageList,
    setLanguageObj,
  }
})
