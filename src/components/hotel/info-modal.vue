<template>
  <img
    src="https://hx-mp-res.hitrips.cn/google-hotel-web/info.png"
    width="16"
    alt=""
    class="cursor-pointer"
    @click="handleClick"
  />

  <Modal
    v-model:visible="visible"
    @cancel="handleCancel"
    :title="props.title || t('components.rightPriceDetails.taxInfoLabel')"
    :footer="false"
    title-align="start"
  >
    <div class="text-[#373D45] text-[16px]">
      <slot></slot>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal } from '@arco-design/web-vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  title?: string
}>()
const { t } = useI18n()
const visible = ref(false)

const handleClick = () => {
  visible.value = true
}

const handleCancel = () => {
  visible.value = false
}
</script>
