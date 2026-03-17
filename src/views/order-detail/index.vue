<template>
  <div
    class="w-[1160px] mx-auto bg-[#fff] pt-[70px]"
    style="min-height: calc(100vh - 332px)"
  >
    <div
      class="flex items-center gap-[12px] pt-[24px] mb-[12px] text-[rgb(var(--arcoblue-6))] cursor-pointer"
      @click="goOrderList"
    >
      <icon-arrow-left :size="16" />
      <span class="text-[16px]">{{ $t('order.hotelOrder') }}</span>
    </div>

    <div class="pb-[40px] flex items-start gap-[20px]">
      <div class="flex-auto w-0">
        <div class="border-[1px] border-[#E2E3E5] rounded-[12px] pt-[24px] pr-[24px] pb-[20px] mb-[24px]">
          <div class="h-[28px] flex items-center gap-[12px]">
            <div class="bg-[#373D45] h-[28px] w-[6px] rounded-tr-[4px] rounded-br-[4px]"></div>
            <div class="text-[24px] font-bold">{{ getOrderStatusName(detailData?.status as Status) }}</div>
            <div
              v-if="detailData?.status === Status.Paying && detailData.createTime"
              class="ml-[4px]"
            >
              <Countdown
                :value="new Date(detailData.createTime).getTime() + 15 * 60 * 1000"
                format="mm:ss"
                :now="Date.now()"
                start
                @finish="handleFinish(detailData)"
                :value-style="{ color: '#F33F3E', fontSize: '24px', fontWeight: 'bold', backgroundColor: 'rgba(243,63,62,0.1)', borderRadius: '4px', padding: '0px 6px' }"
              />
            </div>
          </div>
          <div class="pt-[12px] pl-[20px]">
            <div class="flex items-center gap-[8px]">
              <div class="text-[#757B82]">
                <span>{{ getOrderDesc(detailData?.status) }}</span>
              </div>
              <!-- <div
                class="flex items-center gap-[2px]"
                v-if="detailData?.refundStatus && detailData?.refundStatus !== RefundStatus.Unrefund"
              >
                <div class="text-[#13AB61]">{{ getRefundStatusName(detailData!.refundStatus as RefundStatus) }}</div>
                >
              </div> -->
            </div>
            <div class="mt-[12px] mb-[20px] border-t-[1px] border-dotted border-[#D8D8D8]"></div>
            <div class="rounded-[12px] py-[10px] px-[24px] gap-[18px] grid grid-cols-2">
              <Row
                class="col-span-2"
                :gutter="20"
              >
                <Col flex="120px">{{ $t('order.itineraryCode') }}</Col>
                <Col flex="auto">{{ detailData?.itineraryId || '--' }}</Col>
              </Row>
              <div class="col-span-2 grid grid-cols-2 gap-[18px]">
                <Row
                  :gutter="20"
                  v-for="(room, index) in detailData?.rooms"
                  :key="room.confirmationId"
                >
                  <Col flex="120px">{{ $t('order.confirmationNumber', { num: index + 1 }) }}</Col>
                  <Col flex="auto">{{ room.confirmationId || '--' }}</Col>
                </Row>
              </div>
              <!-- <Row :gutter="20">
                <Col flex="120px">{{ $t('order.orderNumber') }}</Col>
                <Col flex="auto">{{ detailData?.orderId }}</Col>
              </Row> -->
              <Row :gutter="20">
                <Col flex="120px">{{ $t('order.bookingDate') }}</Col>
                <Col flex="auto">{{ detailData?.createTime }}</Col>
              </Row>
            </div>
          </div>
        </div>
        <!-- 退款状态 -->
        <div
          v-if="detailData?.payStatus && detailData?.status === Status.Canceled"
          class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px] mb-[16px]"
        >
          <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">{{ $t('orderDetail.statusLabel') }}</div>
          <div class="px-[24px] pt-[16px] pb-[20px]">
            <div class="flex items-center justify-between">
              <div class="text-[#333] text-[20px] font-bold">
                {{ $t('orderDetail.refundedToAccount', { paymentMethod: PayChannelName[detailData?.payChannel as PayChannel] }) }}
              </div>
              <div class="flex gap-[4px] items-baseline font-bold text-[#F33F3E]">
                <span class="text-[16px]">{{ detailData?.currency }}</span>
                <span class="text-[24px]">{{ detailData?.refundAmount || 0 }}</span>
              </div>
            </div>
            <div
              class="text-[18px] leading-[28px]"
              :class="RefundStatusClass(detailData?.refundStatus)"
            >
              {{ $t(`hotelDetail.refundStatusName.${detailData?.refundStatus}`) }}
            </div>
            <Button
              type="primary"
              class="h-[48px] mt-[12px] rounded-[8px]"
              @click="onPayInfo('refundInfo')"
            >
              {{ $t('orderDetail.viewDetails') }}
            </Button>
          </div>
        </div>
        <div class="custom-card">
          <div class="title">{{ $t('order.checkInInfo') }}</div>
          <div class="px-[24px] py-[20px]">
            <div
              v-for="(room, index) in detailData?.rooms"
              :key="index"
              class="mb-[10px]"
            >
              <div class="leading-[30px] mb-[10px] text-[18px] font-bold">
                {{ $t('order.room') }}{{ index + 1 }} （{{ room.adultNum }}{{ (room.adultNum || 0) > 1 ? $t('order.adults') : $t('order.adult') }}
                <span v-if="room.kidAgeList && room.kidAgeList.length > 0"> {{ room.kidAgeList?.length }}{{ room.kidAgeList.length > 1 ? $t('order.children') : $t('order.child') }}{{ getAge(room.kidAgeList) }} </span>）
              </div>
              <div class="pb-[10px] border-b-[1px] border-[#E2E3E5] grid grid-cols-2 gap-[20px] text-[16px]">
                <div>
                  <div class="mb-[4px]">{{ $t('order.lastName') }}</div>
                  <div class="font-bold">{{ room.familyName }}</div>
                </div>
                <div>
                  <div class="mb-[4px]">{{ $t('order.firstName') }}</div>
                  <div class="font-bold">{{ room.givenName }}</div>
                </div>
              </div>
            </div>
            <div class="mt-[10px] grid grid-cols-2 gap-[20px] text-[16px]">
              <div>
                <div class="mb-[4px]">{{ $t('order.phone') }}</div>
                <div class="font-bold">{{ detailData?.phone }}</div>
              </div>
              <div>
                <div class="mb-[4px]">{{ $t('order.email') }}</div>
                <div class="font-bold">{{ detailData?.email }}</div>
              </div>
            </div>
          </div>
        </div>

        <div
          class="custom-card mt-[24px]"
          v-if="detailData?.ticketList && detailData.ticketList.length > 0"
        >
          <div class="title">{{ $t('order.flightInfo') }}</div>
          <div class="px-[24px] py-[20px]">
            <div
              v-for="(ticket, index) in detailData.ticketList"
              :key="index"
              :class="[index !== detailData.ticketList.length - 1 ? 'mb-[20px]' : '']"
            >
              <div class="leading-[30px] mb-[10px] text-[18px] font-bold">
                {{ $t('order.passenger', { num: index + 1 }) }}
                <span v-if="typeof ticket.kidAge === 'number'">{{ `（${$t('order.child')} ${ticket.kidAge}${$t('order.yearsOld')}）` }}</span>
                <span v-else>（{{ $t('order.adult') }}）</span>
              </div>
              <div class="pb-[10px] border-b-[1px] border-[#E2E3E5] grid grid-cols-2 gap-[20px] text-[16px] mb-[10px]">
                <div>
                  <div class="mb-[4px]">{{ $t('order.lastName') }}</div>
                  <div class="font-bold">{{ ticket.familyName }}</div>
                </div>
                <div>
                  <div class="mb-[4px]">{{ $t('order.firstName') }}</div>
                  <div class="font-bold">{{ ticket.givenName }}</div>
                </div>
              </div>
              <div class="pb-[10px] border-b-[1px] border-[#E2E3E5] grid grid-cols-2 gap-[20px] text-[16px] mb-[10px]">
                <div>
                  <div class="mb-[4px]">{{ $t('order.flightNumber') }}</div>
                  <div class="font-bold">{{ ticket.flightNumber }}</div>
                </div>
                <div>
                  <div class="mb-[4px]">{{ $t('order.date') }}</div>
                  <div class="font-bold">{{ ticket.date }}</div>
                </div>
              </div>
              <div class="pb-[10px] border-b-[1px] border-[#E2E3E5] grid grid-cols-2 gap-[20px] text-[16px] mb-[10px]">
                <div>
                  <div class="mb-[4px]">{{ $t('order.departureAirport') }}</div>
                  <div class="font-bold">{{ ticket.departureAirport }}</div>
                </div>
                <div>
                  <div class="mb-[4px]">{{ $t('order.arrivalAirport') }}</div>
                  <div class="font-bold">{{ ticket.arrivalAirport }}</div>
                </div>
              </div>
              <div
                class="grid grid-cols-2 gap-[20px] text-[16px]"
                :class="[index !== detailData.ticketList.length - 1 ? 'pb-[10px] border-b-[1px] border-[#E2E3E5]' : '']"
              >
                <div>
                  <div class="mb-[4px]">{{ $t('order.ticketNumber') }}</div>
                  <div class="font-bold">{{ ticket.ticketNumber }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px]">
          <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">{{ $t('order.cancelPolicy') }}</div>
          <div class="px-[24px] pt-[16px] pb-[20px]">
            <div
              class="flex items-center gap-[4px] text-[16px] mb-[5px]"
              v-if="detailData?.currentRefundability"
              :class="[detailData?.currentRefundability === 'NON_REFUNDABLE' ? 'text-[#F33F3E]' : 'text-[#13AB61]']"
            >
              <img
                :src="detailData?.currentRefundability === 'NON_REFUNDABLE' ? 'https://hx-mp-res.hitrips.cn/google-hotel-web/disabled.png' : 'https://hx-mp-res.hitrips.cn/google-hotel-web/rule.png'"
                alt=""
                class="w-[16px]"
              />
              {{ $t(`hotelDetail.refundability.${detailData?.currentRefundability}`) }}
            </div>
            <div
              class="text-[16px]"
              v-for="ruleItem in detailData?.cancelPenalties"
              :key="ruleItem.descriptions"
            >
              <span class="mr-[5px]">・</span>
              <span>{{ ruleItem.descriptions }}</span>
            </div>
          </div>
        </div>
        <!-- 付款信息 -->
        <div
          v-if="detailData?.payStatus"
          class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px]"
        >
          <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">{{ $t('orderDetail.payInfo') }}</div>
          <div class="px-[24px] pt-[16px] pb-[20px]">
            <div class="flex items-center justify-between">
              <div class="text-[#333] text-[20px] font-bold">{{ $t('common.totalPrice') }}</div>
              <div class="flex gap-[4px] items-baseline font-bold text-[#F33F3E]">
                <span class="text-[16px]">{{ detailData?.currency }}</span>
                <span class="text-[24px]">{{ detailData?.priceInfo?.totalPrice }}</span>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <div class="text-[#333] text-[16px]">{{ $t('orderDetail.paidAmount') }}</div>
              <div class="flex gap-[4px] items-baseline text-[16px]">
                <span>{{ detailData?.currency }}</span>
                <span>{{ detailData?.priceInfo?.paymentPrice }}</span>
              </div>
            </div>
            <Button
              type="primary"
              class="h-[48px] mt-[12px] rounded-[8px]"
              @click="onPayInfo('payInfo')"
            >
              {{ $t('orderDetail.viewPayInfo') }}
            </Button>
            <div class="flex p-[16px] gap-[8px] mt-[12px] bg-[rgba(19,171,97,0.12)] rounded-[8px]">
              <div class="shrink-0 flex items-center h-[24px]">
                <img
                  class="w-[20px]"
                  src="https://hx-mp-res.hitrips.cn/google-hotel-web/limited-cancel.png"
                  alt=""
                />
              </div>
              <div>
                <div class="text-[16px] text-[#333] font-bold">{{ $t('common.payment.success') }}</div>
                <div class="text-[#333]">{{ $t('orderDetail.chargedSuccess') }}</div>
              </div>
            </div>
          </div>
        </div>
        <OrderDetailInfo :fees="fees"></OrderDetailInfo>
      </div>
      <RightPriceDetails :detailData="detailData">
        <!-- 待支付 -->
        <template v-if="detailData?.status === Status.Paying">
          <!-- 取消预订 -->
          <CancelModal
            :detailData="detailData"
            @cancelSuccess="getDetail()"
          ></CancelModal>
          <Button
            type="primary"
            class="flex-1 max-w-[184px] rounded-[8px] h-[56px] text-[18px]"
            long
            @click="onConfirmReserve"
          >
            {{ $t('orderDetail.confirm') }}
          </Button>
        </template>
        <!-- 待确认 -->
        <template v-if="detailData?.status === Status.Confirming">
          <!-- 取消预订 -->
          <CancelModal
            v-if="detailData?.currentRefundability === CurrentRefundability.NonRefundable"
            :detailData="detailData"
            @cancelSuccess="getDetail()"
          ></CancelModal>
          <Button
            type="primary"
            class="flex-1 max-w-[184px] rounded-[8px] h-[56px] text-[18px]"
            long
            @click="goHotelDetail(detailData?.propertyId)"
          >
            {{ $t('orderDetail.bookAgain') }}
          </Button>
        </template>
        <!-- 已确认/已完成/已取消 -->
        <template v-if="detailData?.status === Status.Checking || detailData?.status === Status.Completed || detailData?.status === Status.Canceled">
          <!-- 取消预订 -->
          <CancelModal
            v-if="detailData?.status === Status.Checking && detailData?.currentRefundability === CurrentRefundability.NonRefundable"
            :detailData="detailData"
            @cancelSuccess="getDetail()"
          ></CancelModal>
          <Button
            v-if="detailData?.payStatus"
            class="flex-1 max-w-[184px] rounded-[8px] h-[56px] custom-btn text-[18px]"
            :class="[detailData?.hasSendEmail || hasSave ? 'disable-btn' : '']"
            long
            status="normal"
            @click="handleSave"
            :disabled="detailData?.hasSendEmail || hasSave"
          >
            {{ $t('order.saveReceipt') }}
          </Button>
          <Button
            type="primary"
            class="flex-1 max-w-[184px] rounded-[8px] h-[56px] text-[18px]"
            long
            @click="goHotelDetail(detailData?.propertyId)"
          >
            {{ $t('orderDetail.bookAgain') }}
          </Button>
        </template>
      </RightPriceDetails>
    </div>
  </div>
  <Modal
    :footer="false"
    v-model:visible="visible"
    hide-title
    :mask="false"
    :bodyStyle="{ backgroundColor: 'transparent' }"
    :style="{ backgroundColor: 'transparent' }"
    :modalStyle="{ backgroundColor: 'transparent' }"
    :escToClose="false"
    :closable="false"
    :maskClosable="false"
  >
    <div class="flex items-center justify-center">
      <Spin dot></Spin>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { Modal, Button, Row, Col, Countdown, Message, Spin } from '@arco-design/web-vue'
import { ref, onMounted } from 'vue'
import { Status, OrderDetailRes, RefundStatus, RefundStatusName, PayChannelName, PayChannel, CurrentRefundability } from '@/composable/hotel/hotel.d'
import { useHotel } from '@/composable/hotel/hotel'
import OrderDetailInfo from '@/components/hotel/order-detail-info.vue'
import dayjs from 'dayjs'
import { scrollInjectionKey } from '@/composable/keys'
import RightPriceDetails from '@/components/right-price-details/index.vue'
import { useI18nStore } from '@/store/i18n'
import { useI18n } from 'vue-i18n'
import CancelModal from './components/cancel-modal.vue'

const { locale, t } = useI18n()
const languageObj = computed(() => {
  return useI18nStore().languageObj[locale.value]
})
const { getOrderDetail, saveDocument } = useHotel()
const route = useRoute()
const scrollRef = inject(scrollInjectionKey)
const router = useRouter()

const visible = ref(false)
const detailData = ref<OrderDetailRes>()
const fees = computed(() => {
  const newFees = detailData.value?.reservationMustRead?.fees || {}
  const knowBeforeYouGo = detailData.value?.reservationMustRead?.policies?.knowBeforeYouGo
  return {
    ...newFees,
    generals: detailData.value?.general,
    knowBeforeYouGo,
  }
})

const getOrderStatusName = (status?: Status) => {
  switch (status) {
    case Status.Canceled:
      return t('order.statusCanceled')
    case Status.Checking:
      return t('order.statusChecking')
    case Status.Completed:
      return t('order.statusCompleted')
    case Status.Confirming:
      return t('order.statusConfirming')
    case Status.Paying:
      return t('order.statusPaying')
    default:
      return ''
  }
}
const getOrderDesc = (status?: Status) => {
  switch (status) {
    case Status.Paying:
      return t('order.orderDescWaitPay')
    case Status.Canceled:
      return t('order.orderDescCanceled')
    case Status.Checking:
      return t('order.orderDescChecking')
    case Status.Completed:
      return t('order.orderDescCompleted')
    case Status.Confirming:
      return t('order.orderDescConfirming')
    default:
      return ''
  }
}
const RefundStatusClass = (status?: RefundStatus) => {
  switch (status) {
    case RefundStatus.REFUNDING:
      return 'text-[#FF5D15]'
    case RefundStatus.REFUNDED:
      return 'text-[#13AB61]'
    case RefundStatus.REFUNDFAILED:
      return 'text-[#F33F3E]'
    default:
      return ''
  }
}

const getDetail = () => {
  getOrderDetail(route.query.orderId as string).then((res) => {
    detailData.value = res.data
    ;(scrollRef as any).value.scrollTo({ top: 0 })
    if (detailData.value?.status === Status.Paying && detailData.value.createTime && dayjs(detailData.value.createTime).add(15, 'minute').isBefore(dayjs().format('YYYY-MM-DD HH:mm:ss'))) {
      handleFinish(detailData.value)
    }
  })
}
const handleFinish = (item: any) => {
  item.status = Status.Canceled
}
const onPayInfo = (type: string) => {
  router.push({
    path: `/${locale.value}/hotel/transaction-detail`,
    query: {
      orderId: route.query.orderId,
      pageType: type,
    },
  })
}
const onConfirmReserve = () => {
  router.push({
    path: `/${locale.value}/hotel/order-pay`,
    query: {
      orderId: route.query.orderId,
    },
  })
}
const getAge = (ages: number[]) => {
  return ages.map((age) => `${age}${t('order.yearsOld')}`).join('、')
}

const goOrderList = () => {
  router.push({
    path: `/${locale.value}/personal-center/order-center`,
  })
}

const hasSave = ref(false)
const handleSave = () => {
  hasSave.value = true
  visible.value = true
  saveDocument({ orderId: route.query.orderId as string })
    .then((res) => {
      Message.success(t('order.saveSuccess'))
    })
    .finally(() => {
      visible.value = false
    })
}

const goHotelDetail = (hotelId?: string) => {
  router.push({
    path: `/${locale.value}/hotel/hotel-detail`,
    query: {
      id: hotelId,
      from: 'order-detail',
    },
  })
}
onMounted(() => {
  getDetail()
})
</script>

<style scoped lang="less">
.custom-card {
  border: 1px solid #e2e3e5;
  border-radius: 12px;
  .title {
    height: 60px;
    line-height: 60px;
    padding: 0 24px;
    box-sizing: border;
    border-bottom: 1px solid #e2e3e5;
    font-weight: 700;
    font-size: 20px;
    color: #07080a;
  }
}

.score-bg {
  background: linear-gradient(270deg, #4c81eb 0%, rgba(76, 129, 235, 0.37) 100%);
}
:deep(.arco-checkbox) {
  .arco-icon-hover {
    top: -10px;
  }
  .arco-checkbox-label {
    color: #757b82;
  }
}

:deep(.custom-btn.arco-btn) {
  background-color: #373d45;
  color: #fff;
  &.disable-btn {
    opacity: 0.8;
  }
  &:hover {
    opacity: 0.8;
  }
}
</style>
