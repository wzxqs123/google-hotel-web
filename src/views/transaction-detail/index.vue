<template>
  <div
    class="w-[1160px] mx-auto bg-[#fff] pt-[70px]"
    style="min-height: calc(100vh - 332px)"
  >
    <div class="pt-[18px] mb-[40px]">
      <span
        @click="goBack"
        class="cursor-pointer"
        >{{ $t('transactionDetail.orderDetails') }}</span
      >
      > <span class="text-[rgb(var(--arcoblue-6))]">{{ $t('transactionDetail.paidOrders') }}</span>
    </div>
    <div class="text-[32px] mb-[48px] font-bold">{{ $t('transactionDetail.transactionDetails') }}</div>
    <div class="flex flex-col items-center justify-center">
      <img
        src="https://hx-mp-res.hitrips.cn/google-hotel-web/transaction.png"
        alt=""
        class="w-[50px] mb-[22px]"
      />
      <div class="flex items-center gap-[4px] text-[32px] mb-[10px] font-bold">
        <span>{{ detailData?.currency }}</span>
        <span v-if="pageType === 'payInfo'">{{ detailData?.priceInfo?.paymentPrice || 0 }}</span>
        <span v-else>{{ detailData?.refundAmount || 0 }}</span>
      </div>
      <div class="text-[16px] mb-[14px] font-bold">{{ detailData?.hotel?.name }}</div>
      <Tag
        v-if="pageType === 'payInfo'"
        :color="detailData?.payStatus ? 'green' : 'red'"
        class="font-bold"
      >
        {{ detailData?.payStatus ? $t('common.paid') : $t('common.unpaid') }}
      </Tag>
      <Tag
        v-else
        :color="detailData?.refundStatus === RefundStatus.REFUNDED ? 'green' : 'red'"
        class="font-bold"
      >
        {{ $t(`hotelDetail.refundStatusName.${detailData?.refundStatus}`) }}
      </Tag>
      <Button
        v-if="pageType !== 'payInfo'"
        class="mt-[16px] w-[128px] h-[48px] rounded-[8px] text-[16px]"
        type="primary"
        @click="visible = true"
      >
        {{ $t('transactionDetail.viewRefundHistory') }}
      </Button>
    </div>
    <div class="mt-[16px] text-[20px] mb-[14px] font-bold">{{ $t('transactionDetail.transactionDetails') }}</div>
    <div class="flex flex-col gap-[16px] pb-[26px]">
      <div class="flex items-center justify-between text-[#666666]">
        <div>{{ pageType === 'payInfo' ? $t('transactionDetail.transactionDate') : $t('transactionDetail.initiatedOn') }}</div>
        <div>{{ pageType !== 'payInfo' ? detailData?.payTime || '-' : detailData?.refundStartTime || '-' }}</div>
      </div>
      <div class="flex items-center justify-between text-[#666666]">
        <div>{{ $t('transactionDetail.handledBy') }}</div>
        <div>google-hotel.hitrips.cn</div>
      </div>
      <div class="flex items-center justify-between text-[#666666]">
        <div>{{ $t('transactionDetail.paymentMethod') }}</div>
        <div
          v-if="detailData?.payChannel === PayChannel.PAYPAL"
          class="flex items-center gap-[4px]"
        >
          <div class="border-[#E6EAEE] border-[1px] h-[18px] w-[36px]">
            <img
              src="https://hx-mp-res.hitrips.cn/google-hotel-web/pay-pal.png"
              alt=""
              class="w-full h-full"
            />
          </div>
          <div>PayPal</div>
        </div>
      </div>
    </div>
  </div>
  <Modal
    v-model:visible="visible"
    :title="t('transactionDetail.refundHistory')"
    width="600px"
    title-align="start"
    :footer="false"
  >
    <div class="border-[1px] border-[#E2E3E5] rounded-[8px] h-[60px] flex items-center justify-between px-[16px] mb-[24px]">
      <div
        v-if="detailData?.payChannel === PayChannel.PAYPAL"
        class="flex items-center gap-[8px]"
      >
        <div class="border-[#E6EAEE] border-[1px] border-dashed h-[24px] w-[48px]">
          <img
            src="https://hx-mp-res.hitrips.cn/google-hotel-web/pay-pal.png"
            alt=""
            class="w-full h-full"
          />
        </div>
        <div>PayPal</div>
      </div>
      <div class="text-[16px]">
        <span>{{ detailData?.currency }}</span>
        <span>{{ detailData?.refundAmount || 0 }}</span>
      </div>
    </div>
    <Timeline>
      <TimelineItem
        v-if="detailData?.refundEndTime"
        :label="t('transactionDetail.completed')"
      >
        <template #dot>
          <img
            src="https://hx-mp-res.hitrips.cn/google-hotel-web/limited-cancel.png"
            alt=""
            class="w-[30px] h-[30px]"
          />
        </template>
        {{ $t('transactionDetail.refundedOn', { date: detailData?.refundEndTime }) }}
      </TimelineItem>
      <TimelineItem
        v-if="detailData?.refundStartTime"
        :label="t('transactionDetail.processingTime')"
      >
        <template #dot>
          <img
            src="https://hx-mp-res.hitrips.cn/google-hotel-web/limited-cancel.png"
            alt=""
            class="w-[30px] h-[30px]"
          />
        </template>
        {{ $t('transactionDetail.refundInitiatedOn', { date: detailData?.refundStartTime }) }}
      </TimelineItem>
      <TimelineItem :label="t('transactionDetail.trackStatusHint')">
        <template #dot>
          <img
            src="https://hx-mp-res.hitrips.cn/google-hotel-web/paying.png"
            alt=""
            class="w-[30px] h-[30px]"
          />
        </template>
        {{ $t('transactionDetail.processing') }}
      </TimelineItem>
      <TimelineItem :label="t('transactionDetail.issuedToOriginalMethod')">
        <template #dot>
          <img
            src="https://hx-mp-res.hitrips.cn/google-hotel-web/dot.png"
            alt=""
            class="w-[30px] h-[30px]"
          />
        </template>
        {{ $t('transactionDetail.receivedRefund') }}
      </TimelineItem>
    </Timeline>
  </Modal>
</template>

<script setup lang="ts">
import { Tag, Button, Modal, Timeline, TimelineItem } from '@arco-design/web-vue'
import { useHotel } from '@/composable/hotel/hotel'
import { OrderDetailRes, RefundStatus, RefundStatusName, PayChannel } from '@/composable/hotel/hotel.d'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const router = useRouter()
const route = useRoute()
const visible = ref(false)
const { getOrderDetail } = useHotel()
const detailData = ref<OrderDetailRes>()
const pageType = ref('payInfo') // refundInfo: 退款，payInfo: 付款信息

const getDetail = () => {
  getOrderDetail(route.query.orderId as string).then((res) => {
    detailData.value = res.data
  })
}
const goBack = () => {
  router.go(-1)
}
onMounted(() => {
  pageType.value = route.query.pageType as string
  getDetail()
})
</script>

<style scoped lang="less">
:deep(.arco-timeline-item-dot-custom) {
  width: 30px;
  height: 30px;
  .arco-icon {
    width: 30px;
    height: 30px;
  }
}
:deep(.arco-timeline-item-content-wrapper) {
  margin-left: 20px;
}
:deep(.arco-timeline-item) {
  margin-left: 10px;
}
</style>
