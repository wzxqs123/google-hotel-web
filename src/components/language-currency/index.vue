<template>
  <Space
    :size="0"
    class="cursor-pointer"
    @click="openVisible"
  >
    <template #split>
      <Divider
        direction="vertical"
        :margin="8"
      />
    </template>
    <img
      v-if="languageObj?.iconUrl"
      class="w-[20px] h-[20px]"
      :src="languageObj?.iconUrl"
      alt=""
    />
    <div>{{ languageObj?.currency || '-' }}</div>
  </Space>
  <Modal
    v-model:visible="visible"
    :width="480"
    title="显示设置"
    title-align="start"
    :footer="false"
    modal-class="rounded-[12px]"
    @cancel="closeModal"
    @click="handleSelect"
  >
    <div class="mx-[-4px]">
      <div class="text-[16px] text-[#333] leading-[22px] mb-[15px]">适用价格将转换为你所选的货币并以该货币显示。支付时所使用 的货币可能根据你的预订而有所不同，且还可能产生服务费。</div>
      <LanguageChoose
        ref="languageChooseRef"
        @onSave="closeModal"
      ></LanguageChoose>
    </div>
  </Modal>
</template>
<script setup lang="ts">
import { Space, Divider, Modal } from '@arco-design/web-vue'
import { useLanguageCurrency } from '@/composable/language-currency/index'
import { useI18nStore } from '@/store/i18n'
import { useI18n } from 'vue-i18n'
import LanguageChoose from './composable/language-choose.vue'

const { locale } = useI18n()
const { setLanguageList, setLanguageObj } = useI18nStore()
const { languageSelector } = useLanguageCurrency()

const visible = ref(false)
const languageObj = computed(() => {
  return useI18nStore().languageObj[locale.value]
})
const languageChooseRef = ref()

const onLanguageList = () => {
  languageSelector().then((res) => {
    setLanguageList(res.rows)
    if (res.rows.length > 0) {
      setLanguageObj(res.rows)
    }
  })
}
const openVisible = () => {
  visible.value = true
  languageChooseRef.value.handleLanguageClick(locale.value)
}
const closeModal = () => {
  visible.value = false
}
const handleSelect = () => {
  languageChooseRef.value.handleClose()
}
onMounted(() => {
  onLanguageList()
})
</script>
<style scoped lang="less"></style>
