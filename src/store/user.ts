import { ref } from 'vue'
import { defineStore } from 'pinia'
import { UserInfo } from '@/composable/account/info'
import { useFingerprint } from '@/hooks/useFingerprint'

export const useUserStore = defineStore('user', () => {
  const scrollTopNum = ref(0)
  const prevPageScrollTopNum = ref(0) // 上一页滚动条位置
  const isSetBackTop = ref(false)
  const navSelLogoned = ref('Hotel')
  const userDetails = ref<Partial<UserInfo>>({}) // 用户详情
  const visitorId = ref<string>('') // 访客 id
  const emailInfo = ref<{ email: string; emailCaptcha: string }>({ email: '', emailCaptcha: '' }) // 邮箱验证信息

  const setScrollTopNum = (num: number) => {
    scrollTopNum.value = num
  }
  const setPrevPageScrollTopNum = (num: number) => {
    prevPageScrollTopNum.value = num
  }
  const setNavSel = (sel: string) => {
    navSelLogoned.value = sel
  }
  const setUserDetails = (info: Partial<UserInfo>) => {
    userDetails.value = {
      ...userDetails.value,
      ...info,
    }
  }
  const updatedIsSetBackTop = (val: boolean) => {
    isSetBackTop.value = val
  }
  const getFingerprint = async () => {
    const fingerprint = await useFingerprint()
    useUserStore().visitorId = fingerprint?.visitorId || ''
  }
  
  const setEmailInfo = (info: { email: string; emailCaptcha: string }) => {
    emailInfo.value = info
  }
  
  const clearEmailInfo = () => {
    emailInfo.value = { email: '', emailCaptcha: '' }
  }
  
  return {
    scrollTopNum,
    prevPageScrollTopNum,
    navSelLogoned,
    userDetails,
    isSetBackTop,
    visitorId,
    emailInfo,
    setScrollTopNum,
    setNavSel,
    setUserDetails,
    updatedIsSetBackTop,
    setPrevPageScrollTopNum,
    getFingerprint,
    setEmailInfo,
    clearEmailInfo
  }
})
