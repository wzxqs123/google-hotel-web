import useFetch from '@/fetch/use-fetch'
// import { Result } from '@/types/fetch'
import { PageResult } from '@/types/page'
import { LanguageSelectorVo } from './type.d'
import { SERVICE_TOOLS_GATEWAY } from '../constant'

const fetch = useFetch()
export const useLanguageCurrency = () => {
  // 语言选择器
  const languageSelector = () => {
    return fetch.get<PageResult<LanguageSelectorVo>>(`/app/${SERVICE_TOOLS_GATEWAY}/common/language/selector`)
  }

  return {
    languageSelector,
  }
}
