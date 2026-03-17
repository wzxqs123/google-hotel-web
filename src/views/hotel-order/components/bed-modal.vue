<template>
  <a @click="handleClick"> {{ $t('hotelOrder.bedModal.optional') }} > </a>

  <Modal
    v-model:visible="visible"
    @cancel="handleCancel"
    :title="t('hotelOrder.bedModal.bedPreferenceLabel')"
    :footer="false"
    title-align="start"
  >
    <div class="text-[#757B82] mb-[14px]">{{ $t('hotelOrder.bedModal.bedPreferenceDisclaimer') }}</div>
    <Form
      :model="form"
      ref="formRef"
      auto-label-width
      layout="vertical"
    >
      <FormItem
        :label="t('hotelOrder.bedModal.bedTypeLabel')"
        field="bedGroupId"
        :rules="[{ required: true, message: t('hotelOrder.bedModal.bedTypePlaceholder') }]"
      >
        <Select
          v-model="form.bedGroupId"
          :placeholder="t('hotelOrder.bedModal.bedTypePlaceholder')"
          :options="props.options"
        ></Select>
      </FormItem>
    </Form>
    <Button
      type="primary"
      long
      size="large"
      class="rounded-[12px] h-[48px] mt-[14px]"
      @click="handleSave"
      :disabled="!form.bedGroupId"
    >
      {{ $t('common.saveAndClose') }}
    </Button>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Modal, Form, FormItem, Select, Button } from '@arco-design/web-vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  options: { label?: string; value?: string }[]
  id?: string
}>()

const emit = defineEmits<{
  (e: 'save', value: string): void
}>()
const { t } = useI18n()
const visible = ref(false)
const form = ref({
  bedGroupId: props.id,
})
const formRef = ref()

const handleClick = () => {
  visible.value = true
}

const handleCancel = () => {
  visible.value = false
}
const handleSave = () => {
  formRef.value.validate().then((res: any) => {
    if (!res) {
      emit('save', form.value.bedGroupId!)
      handleCancel()
    }
  })
}
</script>
