<template>
  <Button
    type="primary"
    class="flex-1 max-w-[184px] rounded-[8px] h-[56px] text-[18px]"
    long
    status="danger"
    @click="openVisible"
  >
    {{ $t('order.cancelBooking') }}
  </Button>

  <Modal
    v-model:visible="visible"
    :title="t('orderDetail.cancelModal.confirmCancel')"
    width="600px"
    @close="closeModal"
  >
    <Spin
      :loading="loading"
      :size="40"
      :tip="t('orderDetail.cancelModal.cancelling')"
    >
      <div class="text-[#373D45] mb-[12px]">{{ $t('orderDetail.cancelModal.cancelEntireNotice') }}</div>
      <div class="text-[16px] text-[#333333] font-bold mb-[4px]">{{ $t('hotelOrder.cancellationPolicy') }}</div>
      <div class="text-[#373D45] mb-[12px]">{{ $t('orderDetail.cancelModal.nonRefundablePolicy') }}</div>
      <div class="text-[16px] text-[#333333] font-bold mb-[4px]">
        <span>{{ $t('orderDetail.cancelModal.estimatedAmountLabel') }}</span>
        <span class="text-[#F33F3E]">{{ props.detailData?.currency }}</span>
        <span class="text-[#F33F3E]">{{ props.detailData?.refundAmount || '0.00' }}</span>
      </div>
      <div
        v-if="props.detailData?.payStatus"
        class="text-[#373D45] mb-[18px]"
      >
        <!-- <span>退款详情：将退还</span>
        <span>{{ props.detailData?.currency }}</span>
        <span>{{ props.detailData?.refundAmount || '0.00' }}</span>
        <span>至您的{{ PayChannelName[props.detailData?.payChannel as PayChannel] }}账户</span> -->
        {{ $t('orderDetail.cancelModal.details', { currency: props.detailData?.currency, amount: props.detailData?.refundAmount || '0.00', paymentMethod: PayChannelName[props.detailData?.payChannel as PayChannel] }) }}
      </div>
      <div
        v-else
        class="text-[#373D45] mb-[18px]"
      >
        {{ $t('orderDetail.cancelModal.cancelUnpaidNotice') }}
      </div>
    </Spin>
    <template #footer>
      <div class="flex items-center justify-end">
        <Button
          type="primary"
          @click="handleCancel"
          :disabled="loading"
        >
          {{ $t('orderDetail.cancelModal.confirmCancellation') }}
        </Button>
      </div>
    </template>
  </Modal>
</template>

<script setup lang="ts">
import { Modal, Button, Message, Spin } from '@arco-design/web-vue'
import { OrderDetailRes, PayChannelName, PayChannel } from '@/composable/hotel/hotel.d'
import { useHotel } from '@/composable/hotel/hotel'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  detailData?: OrderDetailRes
}>()
const emit = defineEmits<{
  (e: 'cancelSuccess'): void
}>()
const { locale, t } = useI18n()
const { cancelOrder } = useHotel()
const route = useRoute()
const visible = ref(false)
const loading = ref(false)

const openVisible = () => {
  visible.value = true
}
const closeModal = () => {
  visible.value = false
}
const handleCancel = () => {
  loading.value = true
  cancelOrder({
    orderId: route.query.orderId as string,
  })
    .then(() => {
      Message.success(t('order.cancelSuccess'))
      emit('cancelSuccess')
    })
    .finally(() => {
      loading.value = false
    })
}
</script>
