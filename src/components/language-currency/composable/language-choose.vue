<template>
  <div
    class="h-[48px] rounded-[12px] w-full overflow-hidden px-[16px] py-[6px] mb-[16px] flex items-center border border-[#999999] gap-[8px]"
    @click.prevent.stop="handleOpen"
  >
    <div class="flex-auto flex flex-col justify-between">
      <div class="text-[#333] text-[14px] leading-[20px]">语言</div>
      <Trigger
        :popup-visible="visible"
        trigger="click"
        position="bl"
        :popup-translate="[-16, 6]"
        :arrow-style="{
          width: '14px',
          height: '14px',
          boxShadow: '0 2px 8px 0 rgba(0, 0, 0, 0.15)',
        }"
        update-at-scroll
      >
        <div class="min-h-[22px] cursor-pointer text-[16px] text-[#333] leading-[22px]">{{ languageObj?.language }}</div>
        <template #content>
          <div class="w-[446px] py-[4px] bg-[#fff] rounded-[4px] border border-solid border-[#E5E6EB]">
            <div
              v-for="langItem in useI18nStore().languageList"
              :key="langItem.languageCode"
              class="px-[12px] py-[8px] cursor-pointer text-[14px] text-[#333] leading-[22px] hover:bg-[var(--color-secondary-hover)]"
              :class="[currentLanguage === langItem.languageCode ? '!bg-[#3872E4] text-[#fff]' : '']"
              @click="handleLanguageClick(langItem.languageCode)"
            >
              {{ langItem.language }}
            </div>
          </div>
        </template>
      </Trigger>
    </div>
    <icon-down
      :size="16"
      class="shrink-0 text-[#B4B8BD]"
      :class="visible ? 'rotate-180' : ''"
    />
  </div>
  <div class="h-[48px] rounded-[12px] w-full overflow-hidden px-[16px] py-[6px] mb-[24px] flex items-center border border-[#E2E3E5] gap-[8px]">
    <div class="flex-auto flex flex-col justify-between">
      <div class="text-[#999] text-[14px] leading-[20px]">币种</div>
      <div class="min-h-[22px] cursor-pointer text-[16px] text-[#999] leading-[22px]">{{ `${languageObj?.currency} ${languageObj?.currencySymbol}` }}</div>
    </div>
    <icon-down
      :size="16"
      class="shrink-0 text-[#E7E7E7]"
      :class="visible ? 'rotate-180' : ''"
    />
  </div>
  <div>
    <Button
      type="primary"
      long
      class="h-[48px] rounded-[12px] font-[500] text-[16px]"
      @click="toggleLang"
    >
      保存
    </Button>
  </div>
</template>

<script setup lang="ts">
import { Trigger, Button } from '@arco-design/web-vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18nStore } from '@/store/i18n'
import { useI18n } from 'vue-i18n'

const emit = defineEmits(['onSave'])
const router = useRouter()
const visible = ref(false)
const { locale } = useI18n()
const currentLanguage = ref('')
const languageObj = computed(() => {
  return useI18nStore().languageObj[currentLanguage.value]
})

const handleOpen = () => {
  visible.value = !visible.value
}
const handleClose = () => {
  visible.value = false
}
const handleLanguageClick = (language: string) => {
  currentLanguage.value = language
  handleClose()
}
const toggleLang = () => {
  if (locale.value !== currentLanguage.value) {
    locale.value = currentLanguage.value
    localStorage.setItem('locale', locale.value)
    // 获取当前路径（去掉语言前缀）
    const currentRoute = router.currentRoute.value
    const pathWithoutLang = currentRoute.fullPath.replace(/^\/(zh-CN|en-US)/, currentLanguage.value)

    // 构造新 URL（带新语言前缀）
    const newUrl = `${window.location.origin}/#/${pathWithoutLang}`
    // ✅ 关键：直接赋值 location.href，触发整页刷新
    window.location.href = newUrl
    window.location.reload()
  } else {
    emit('onSave')
  }
}
defineExpose({
  handleClose,
  handleLanguageClick,
})
</script>

<style scoped lang="less"></style>
