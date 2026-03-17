<template>
  <div
    class="w-[1160px] mx-auto bg-[#fff] pt-[70px]"
    style="min-height: calc(100vh - 332px)"
  >
    <div class="h-[56px] flex items-center text-[rgb(var(--arcoblue-6))] text-[16px] mb-[10px]">
      <div
        @click="() => router.go(-1)"
        class="cursor-pointer"
      >
        <icon-arrow-left
          :size="16"
          class="mr-[12px]"
        />
        {{ $t('hotelOrder.backToHotelDetail') }}
      </div>
    </div>
    <Form
      :model="form"
      ref="formRef"
      layout="vertical"
      auto-label-width
    >
      <div class="pb-[40px] flex items-start gap-[20px]">
        <div class="flex-auto w-0">
          <div class="custom-card mb-[24px]">
            <div class="title">{{ $t('hotelOrder.guestInfoTitle') }}</div>
            <div class="px-[24px] py-[20px]">
              <div
                v-for="(room, index) in form.rooms"
                :key="index"
              >
                <div class="leading-[30px] mb-[10px]">
                  {{ $t('hotelOrder.roomNumber', { number: index + 1 }) }}
                  （{{ $t('hotelOrder.adultsCount', { count: room.adultNum }) }}
                  <span v-if="room.kidAgeList && room.kidAgeList.length > 0"> {{ $t('hotelOrder.childrenCount', { count: room.kidAgeList?.length }) }}{{ getAge(room.kidAgeList) }} </span>）
                </div>
                <Row :gutter="20">
                  <Col flex="300px">
                    <FormItem
                      :label="t('hotelOrder.lastName')"
                      :field="`rooms[${index}].familyName`"
                      :rules="[{ required: true, validator: validateNameRule }]"
                    >
                      <Input
                        v-model="room.familyName"
                        :placeholder="t('hotelOrder.namePlaceholder')"
                        :max-length="60"
                      ></Input>
                    </FormItem>
                  </Col>
                  <Col flex="300px">
                    <FormItem
                      :label="t('hotelOrder.firstName')"
                      :field="`rooms[${index}].givenName`"
                      :rules="[{ required: true, validator: validateNameRule }]"
                    >
                      <Input
                        v-model="room.givenName"
                        class="w-[280px]"
                        :placeholder="t('hotelOrder.namePlaceholder')"
                        :max-length="60"
                      ></Input>
                    </FormItem>
                  </Col>
                </Row>
              </div>
              <Row :gutter="20">
                <Col flex="300px">
                  <FormItem
                    :label="t('hotelOrder.phone')"
                    field="number"
                    :rules="[{ required: true, message: t('hotelOrder.phoneRequired') }]"
                  >
                    <Input
                      v-model="form.number"
                      :placeholder="t('hotelOrder.phonePlaceholder')"
                      :max-length="25"
                    ></Input>
                  </FormItem>
                </Col>
                <Col flex="300px">
                  <FormItem
                    :label="t('hotelOrder.email')"
                    field="email"
                    :rules="[
                      { required: true, message: t('hotelOrder.emailRequired') },
                      { type: 'email', message: t('hotelOrder.emailRequired') },
                    ]"
                  >
                    <Input
                      v-model="form.email"
                      :placeholder="t('hotelOrder.emailPlaceholder')"
                      :max-length="60"
                    ></Input>
                  </FormItem>
                </Col>
              </Row>
            </div>
          </div>

          <!-- 政策 -->
          <div class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px]">
            <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">{{ $t('hotelOrder.cancellationPolicy') }}</div>
            <div class="px-[24px] pt-[16px] pb-[20px]">
              <div
                class="flex items-center gap-[4px] text-[16px]"
                v-if="rpInfo?.currentRefundability"
                :class="[rpInfo?.currentRefundability === 'NON_REFUNDABLE' ? 'text-[#F33F3E]' : 'text-[#13AB61]']"
              >
                <img
                  :src="rpInfo?.currentRefundability === 'NON_REFUNDABLE' ? 'https://hx-mp-res.hitrips.cn/google-hotel-web/disabled.png' : 'https://hx-mp-res.hitrips.cn/google-hotel-web/rule.png'"
                  alt=""
                  class="w-[16px]"
                />
                {{ $t(`hotelDetail.refundability.${rpInfo?.currentRefundability}`) }}
              </div>
              <div
                class="text-[16px]"
                v-for="ruleItem in rpInfo?.refundableList"
                :key="ruleItem.descriptions"
              >
                {{ ruleItem.descriptions }}
              </div>
            </div>
          </div>
          <!-- 酒店政策 -->
          <template v-if="detailData?.policies">
            <OrderDetailPolicies :policies="detailData.policies"></OrderDetailPolicies>
          </template>
          <!-- 重要信息 -->
          <template v-if="detailData?.fees">
            <OrderDetailInfo :fees="detailData.fees"></OrderDetailInfo>
          </template>
        </div>
        <RightPriceDetails
          :detailData="detailData"
          :roomDetail="roomDetail"
          :form="form"
          :day="day"
          :startTime="(route.query.startTime as string)"
          :endTime="(route.query.endTime as string)"
          :bedName="bedName"
          :bedGroupOptions="bedGroupOptions"
          :rpInfo="rpInfo"
        >
          <Button
            type="primary"
            class="rounded-[8px] h-[56px]"
            long
            @click="handleSave"
            :disabled="loading"
          >
            {{ $t('hotelOrder.confirmBooking') }}
          </Button>
        </RightPriceDetails>
      </div>
    </Form>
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
import { Modal, Button, Row, Col, Form, FormItem, Input, Spin } from '@arco-design/web-vue'
import { ref, onMounted, watch } from 'vue'
import dayjs from 'dayjs'
import { useSearch } from '@/store'
import { useOrder } from '@/store'
import { HotelDetailRes, CreateOrderQuery, CustomerRoomList, RuleName, RuleCode, HotelRoomRatePriceVO } from '@/composable/hotel/hotel.d'
import { useHotel } from '@/composable/hotel/hotel'
import OrderDetailInfo from '@/components/hotel/order-detail-info.vue'
import OrderDetailPolicies from '@/components/hotel/order-detail-policies.vue'
import RightPriceDetails from './components/right-price-details.vue'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '@/store'

const userStore = useUserStore()
const { locale, t } = useI18n()
const { getHotelDetail, createOrder, getHotelRate } = useHotel()
const route = useRoute()
const orderStore = useOrder()
const searchStore = useSearch()

const router = useRouter()

const checkboxChecked = ref(false)
const validateError = ref(false)
const formRef = ref()
const form = ref<Partial<CreateOrderQuery>>({
  visitorId: userStore.visitorId,
  rooms: [],
  number: '',
  email: '',
  bedGroupId: '',
  checkIn: route.query.startTime as string,
  checkOut: route.query.endTime as string,
  ratePlanCount: searchStore.ratePlanCount,
  propertyId: orderStore.orderInfo.propertyId,
  roomId: '',
  roomName: '',
  rateId: orderStore.rpInfo!.reteId,
})
const detailData = ref<HotelDetailRes>()
const visible = ref(false)
const rpInfo = ref<HotelRoomRatePriceVO>()
// const roomInfo = ref<HotelDetailRes>()

const roomDetail = computed(() => {
  return detailData.value?.roomList?.find((item) => item.roomId === orderStore.orderInfo.roomId)
})

const bedGroupOptions = computed(() => {
  return (
    roomDetail.value?.bedGroupsConfigList?.map((item) => ({
      label: item.description,
      value: item.bedGroupId,
    })) || []
  )
})

watch(bedGroupOptions, (val) => {
  form.value.bedGroupId = val[0].value
})

const bedName = computed(() => {
  return bedGroupOptions.value?.find((item) => item.value === form.value.bedGroupId)?.label
})

const day = ref(0)
onMounted(async () => {
  await userStore.getFingerprint()
  form.value.visitorId = userStore.visitorId

  const customerRoomList: CustomerRoomList[] = route.query.customerRoomList ? JSON.parse(route.query.customerRoomList as string) : []
  day.value = route.query.endTime ? dayjs(route.query.endTime as string).diff(route.query.startTime as string, 'day') : 0
  getHotelDetail({
    propertyId: orderStore.orderInfo.propertyId,
    startDate: route.query.startTime as string,
    endDate: route.query.endTime as string,
    customerRoomList,
  }).then((res) => {
    detailData.value = res.data
    form.value.roomName = res.data?.roomList?.find((item) => item.roomId === orderStore.orderInfo.roomId)?.roomName
    form.value.roomId = res.data?.roomList?.find((item) => item.roomId === orderStore.orderInfo.roomId)?.roomId
  })

  getHotelRate({
    propertyIds: [orderStore.orderInfo.propertyId],
    startDate: route.query.startTime as string,
    endDate: route.query.endTime as string,
    customerRoomList,
    ratePlanCount: searchStore.ratePlanCount,
  }).then((res) => {
    const currentRate = res.data[0]?.roomList?.find((item) => item.roomId === orderStore.orderInfo.roomId)?.roomRateList?.find((item) => item.reteId === orderStore.rpInfo?.reteId)

    rpInfo.value = currentRate
    form.value.rateId = currentRate?.reteId
  })

  form.value.rooms = customerRoomList?.map((item) => {
    return {
      givenName: '',
      familyName: '',
      adultNum: item.adultNum,
      kidAgeList: item.kidAgeList,
    }
  })
})

// 验证姓名是否包含中文
const hasChinese = (str: string) => {
  return /[\u4e00-\u9fa5]/.test(str)
}

// 验证姓名规则（只允许英文和拼音）
const validateNameRule = (value: string, cb: (val?: string) => void) => {
  if (!value) {
    cb(t('hotelOrder.namePlaceholder'))
  } else if (hasChinese(value)) {
    cb(t('hotelOrder.nameFormatNotAllowed'))
  } else {
    cb()
  }
}

const getAge = (ages: number[]) => {
  return ages.map((age) => t('components.search.peopleChoose.ageUnit', { age })).join('、')
}

watch(checkboxChecked, (val) => {
  if (val && validateError.value) {
    validateError.value = false
  }
})
const loading = ref(false)
const handleSave = () => {
  formRef.value.validate().then((res: any) => {
    if (!res) {
      if (rpInfo.value?.saleScenarioPackage === 0 && !checkboxChecked.value) {
        validateError.value = true
        return
      }

      Modal.confirm({
        title: t('hotelOrder.confirmBookingTitle'),
        content: t('hotelOrder.confirmBookingContent'),
        okText: t('button.confirm'),
        cancelText: t('button.cancel'),
        onOk() {
          loading.value = true
          visible.value = true
          createOrder({ ...form.value, totalAmount: rpInfo.value?.paymentPrice })
            .then((res) => {
              if (res.code === 666) {
                // 预定失败跳蛛预定失败页面
                router.replace({
                  path: `/${locale.value}/hotel/booking-failed`,
                  query: {
                    message: res.errorMsg,
                    id: form.value.propertyId,
                  },
                })
              } else {
                // 预定成功跳转订单详情
                // router.replace({
                //   path: '/hotel/order-detail',
                //   query: {
                //     orderId: res.data,
                //   },
                // })
                router.push({
                  path: `/${locale.value}/hotel/order-pay`,
                  query: {
                    orderId: res.data,
                  },
                })
              }
            })
            .finally(() => {
              visible.value = false
              loading.value = false
            })
        },
      })
    }
  })
}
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

:deep(.arco-form-item-content) {
  .arco-input-wrapper {
    background-color: #fff;
    border: 1px solid #e2e3e5;
    border-radius: 12px;
    &.arco-input-focus {
      border: 1px solid @primary-color;
    }
    .arco-input {
      height: 56px;
    }
  }
  .arco-picker {
    background-color: #fff;
    border: 1px solid #e2e3e5;
    border-radius: 12px;
    height: 56px;
    &.arco-picker-focused {
      border: 1px solid @primary-color;
    }
    .arco-picker-input {
      height: 56px;
    }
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
.errorActive {
  :deep(.arco-checkbox) {
    .arco-checkbox-label {
      color: #ff4222;
    }
    .arco-checkbox-icon {
      border-color: #ff4222;
    }
  }
}
.clause {
  color: @primary-color;
  cursor: pointer;
}
</style>
