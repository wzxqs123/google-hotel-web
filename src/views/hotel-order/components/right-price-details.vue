<template>
  <div class="basis-[380px] shrink-0">
    <div class="border border-[#E2E3E5] rounded-[12px] pt-[16px] px-[16px] pb-[16px] mb-[12px]">
      <div class="flex items-stretch gap-[20px] mb-[12px]">
        <div class="basis-[82px] shrink-0 rounded-[4px] overflow-hidden">
          <Image
            :src="props.detailData?.hotelInfo?.image?.links?.['70px']?.href || 'https://hx-mp-res.hitrips.cn/google-hotel-web/img-empty.png'"
            fit="cover"
            width="100%"
            height="100%"
            :preview="false"
          >
            <template #loader>
              <div class="loader-animate"></div>
            </template>
          </Image>
        </div>
        <div class="flex-auto w-0">
          <div class="text-[16px] font-bold mb-[4px]">{{ props.detailData?.hotelInfo?.name }}</div>
          <div
            class="text-[#767675] mb-[4px]"
            v-if="props.detailData?.hotelInfo?.address"
          >
            {{ props.detailData?.hotelInfo?.address }}
          </div>
          <div
            class="flex items-end gap-[4px]"
            v-if="props.detailData?.hotelInfo?.rating"
          >
            <div class="relative flex items-baseline text-[#101D36] shrink-0">
              <div class="relative z-20 text-[20px] font-bold">{{ props.detailData?.hotelInfo?.rating }}</div>
              <div class="relative z-20 ml-[3px] text-[14px]">{{ $t('common.stars') }}</div>
              <div class="absolute bottom-[4px] right-0 left-0 h-[6px] rounded-[3px] score-bg"></div>
            </div>
          </div>
        </div>
      </div>
      <div class="text-[16px] font-bold">{{ props.roomDetail?.roomName }}</div>
      <div
        class="text-[#373D45] mb-[8px]"
        v-if="props.roomDetail?.bedGroupsConfigList && props.roomDetail?.bedGroupsConfigList.length > 0"
      >
        <span v-if="props.roomDetail?.area?.squareMeters"> {{ props.roomDetail?.area?.squareMeters + $t('common.areaUnit') }} </span>
        <span
          v-if="props.roomDetail?.occupancy?.total"
          class="mx-[8px]"
        >
          |
        </span>
        <span v-if="props.roomDetail?.occupancy?.total">
          {{ $t('components.rightPriceDetails.maxOccupancy', { count: props.roomDetail?.occupancy?.total }) }}
        </span>
        <span
          v-if="props.roomDetail?.bedGroupsConfigList && props.roomDetail?.bedGroupsConfigList.length > 0"
          class="mx-[8px]"
        >
          |
        </span>
        <span v-if="props.roomDetail?.bedGroupsConfigList && props.roomDetail?.bedGroupsConfigList.length > 0">
          <span>{{ props.bedName }} </span>
          <template v-if="props.bedGroupOptions.length > 1">
            <BedModal
              :options="props.bedGroupOptions"
              :id="props.form.bedGroupId"
              @save="
                (value) => {
                  props.form.bedGroupId = value
                }
              "
            >
              {{ $t('hotelOrder.bedModal.optional') }} >
            </BedModal>
          </template>
        </span>
      </div>
      <div class="mb-[8px]">
        <div class="text-[#757B82]">{{ $t('order.checkInOutTime') }}</div>
        <div>
          {{
            $t('components.rightPriceDetails.stayPeriod', {
              checkIn: props.startTime,
              checkOut: props.endTime,
            })
          }}
        </div>
      </div>
      <div class="">
        <div class="text-[#757B82]">{{ $t('hotelDetail.meals') }}</div>
        <div>{{ props.rpInfo?.breakfastAmenities && props.rpInfo.breakfastAmenities.length > 0 ? props.rpInfo.breakfastAmenities.join(' ') : $t('hotelDetail.noMeals') }}</div>
      </div>
    </div>
    <div class="border-[1px] rounded-[12px] border-[#E2E3E5] overflow-hidden">
      <div class="border-b-[1px] border-solid border-[#E2E3E5] box-border px-[20px] py-[8px] h-[58px] flex items-center text-[16px] font-bold">{{ $t('components.rightPriceDetails.priceDetailsTitle') }}</div>
      <div class="py-[16px] px-[16px]">
        <!-- 非打包价 -->
        <div class="mb-[8px]">
          <div class="flex items-center justify-between">
            <div class="text-[#373D45]">
              <div class="">
                {{
                  $t('components.rightPriceDetails.roomNightSummary', {
                    roomCount: props.form.rooms!.length,
                    nightCount: day,
                  })
                }}
              </div>
            </div>
            <div class="flex items-baseline gap-[2px] text-[#373D45]">
              <div class="">{{ currency }}</div>
              <div class="">{{ props.rpInfo?.roomRate }}</div>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <div class="text-[#373D45]">
              <div class="">{{ $t('hotelDetail.rpDetailModal.avgPricePerRoomPerNight') }}</div>
            </div>
            <div class="flex items-baseline gap-[2px] text-[#373D45]">
              <div class="">{{ currency }}</div>
              <div class="">{{ props.rpInfo?.roomDaysAveragePrice }}</div>
            </div>
          </div>
          <template
            v-for="dayItem in props.rpInfo?.dayPriceDetail"
            :key="dayItem.date"
          >
            <div class="flex items-baseline justify-between text-[12px] text-[#757B82]">
              <div class="">
                {{ dayItem.date }}
              </div>
              <div class="flex items-baseline gap-[2px]">
                <div class="">{{ currency }}</div>
                <div class="">{{ dayItem.roomRate }}</div>
              </div>
            </div>
          </template>
          <div
            class="flex items-baseline justify-between text-[12px] text-[#757B82]"
            v-if="props.rpInfo?.roomExclusive"
          >
            <div class="">{{ $t('components.rightPriceDetails.additionalFeesTitle') }}</div>
            <div class="flex items-baseline gap-[2px]">
              <div class="">{{ currency }}</div>
              <div class="">{{ props.rpInfo?.roomExclusive }}</div>
            </div>
          </div>
        </div>

        <!-- 税费 -->
        <div class="flex items-center justify-between mb-[8px]">
          <div class="text-[#373D45] flex items-center gap-[4px]">
            {{ $t('components.rightPriceDetails.taxesAndServiceFees') }}
            <InfoModal :title="t('components.rightPriceDetails.taxInfoLabel')">
              {{ $t('components.rightPriceDetails.taxAndServiceFeeDisclaimer') }}
            </InfoModal>
          </div>
          <div class="flex items-baseline gap-[2px] text-[#373D45]">
            <div class="">{{ currency }}</div>
            <div class="">{{ props.rpInfo?.taxFee || 0 }}</div>
          </div>
        </div>
        <!-- 附加费用 -->
        <div
          class="flex items-center justify-between mb-[8px]"
          v-if="props.rpInfo?.exclusive"
        >
          <div class="text-[#373D45]">{{ $t('components.rightPriceDetails.additionalFeesTitle') }}</div>
          <div class="flex items-baseline gap-[2px] text-[#373D45]">
            <div class="">{{ currency }}</div>
            <div class="">{{ props.rpInfo?.exclusive }}</div>
          </div>
        </div>
        <!-- 额外费用（酒店到店收取） -->
        <div
          class="flex items-center justify-between mb-[8px]"
          v-if="props.rpInfo?.mandatoryFee"
        >
          <div class="text-[#373D45]">
            {{ $t('components.rightPriceDetails.additionalChargesTitle') }}
            <div class="text-[#757B82] text-[12px]">{{ $t('components.rightPriceDetails.payAtProperty') }}</div>
          </div>
          <div class="flex items-baseline gap-[2px] text-[#373D45]">
            <div class="">{{ currency }}</div>
            <div class="">{{ props.rpInfo?.mandatoryFee }}</div>
          </div>
        </div>
        <!-- 度假费用（酒店到店收取） -->
        <div
          class="flex items-center justify-between mb-[8px]"
          v-if="props.rpInfo?.resortFee"
        >
          <div class="text-[#373D45]">
            {{ $t('components.rightPriceDetails.packagePrice') }}
            <div class="text-[#757B82] text-[12px]">{{ $t('components.rightPriceDetails.payAtProperty') }}</div>
          </div>
          <div class="flex items-baseline gap-[2px] text-[#373D45]">
            <div class="">{{ currency }}</div>
            <div class="">{{ props.rpInfo?.resortFee }}</div>
          </div>
        </div>
        <!-- 额外税款 -->
        <div
          class="flex items-center justify-between mb-[8px]"
          v-if="props.rpInfo?.mandatoryTax"
        >
          <div class="text-[#373D45]">
            {{ $t('components.rightPriceDetails.additionalTaxesLabel') }}
            <div class="text-[#757B82] text-[12px]">{{ $t('components.rightPriceDetails.payAtProperty') }}</div>
          </div>
          <div class="flex items-baseline gap-[2px] text-[#373D45]">
            <div class="">{{ currency }}</div>
            <div class="">{{ props.rpInfo?.mandatoryTax }}</div>
          </div>
        </div>

        <!-- 非打包价 -->
        <div class="my-[12px] border-t-[1px] border-dotted border-[#D8D8D8]"></div>
        <div class="flex items-center justify-between">
          <div class="text-[16px] text-[#373D45]">{{ $t('common.totalPrice') }}</div>
          <div class="flex items-baseline gap-[2px] font-bold">
            <div class="text-[16px]">{{ currency }}</div>
            <div class="text-[24px]">{{ props.rpInfo?.totalPrice }}</div>
          </div>
        </div>
        <div class="text-[14px] text-[#757B82] flex justify-end mb-[8px]">{{ $t('components.rightPriceDetails.includesTaxesAndFees') }}</div>
        <div class="">
          <div class="flex items-center justify-between text-[#F33F3E] mb-[7px]">
            <div class="text-[16px]">{{ $t('components.rightPriceDetails.payNow') }}</div>
            <div class="flex items-baseline gap-[2px]">
              <div class="text-[16px]">{{ currency }}</div>
              <div class="text-[16px]">{{ props.rpInfo?.paymentPrice }}</div>
            </div>
          </div>

          <div
            class="flex items-center justify-between"
            v-if="typeof props.rpInfo?.payOnDelivery === 'number' && props.rpInfo?.payOnDelivery > 0"
          >
            <div class="text-[16px] text-[#373D45]">{{ $t('components.rightPriceDetails.payAtProperty') }}</div>
            <div class="flex items-center text-[#373D45]">
              <div
                v-if="props.rpInfo?.localPayOnDeliveryUnit && props.rpInfo?.localPayOnDelivery"
                class="text-[#757B82]"
              >
                {{
                  $t('components.rightPriceDetails.approximateAmount', {
                    amount: props.rpInfo?.localPayOnDeliveryUnit + '' + props.rpInfo?.localPayOnDelivery,
                  })
                }}
              </div>
              <div class="flex items-baseline gap-[2px] text-[#373D45]">
                <div class="text-[16px]">{{ currency }}</div>
                <div class="text-[16px]">{{ props.rpInfo?.payOnDelivery }}</div>
              </div>
            </div>
          </div>

          <div
            class="flex items-center justify-end"
            v-if="props.rpInfo?.mandatoryFee"
          >
            <div class="flex items-center text-[#757B82]">
              <div class="text-[#757B82]">（{{ $t('components.rightPriceDetails.additionalChargesTitle') }}）</div>
              <div class="flex items-baseline gap-[2px]">
                <div class="text-[14px]">{{ currency }}</div>
                <div class="text-[14px]">{{ props.rpInfo?.mandatoryFee }}</div>
              </div>
            </div>
          </div>
          <div
            class="flex items-center justify-end"
            v-if="props.rpInfo?.resortFee"
          >
            <div class="flex items-center text-[#757B82]">
              <div class="text-[#757B82]">（{{ $t('components.rightPriceDetails.packagePrice') }}）</div>
              <div class="flex items-baseline gap-[2px]">
                <div class="text-[14px]">{{ currency }}</div>
                <div class="text-[14px]">{{ props.rpInfo?.resortFee }}</div>
              </div>
            </div>
          </div>
          <div
            class="flex items-center justify-end"
            v-if="props.rpInfo?.mandatoryTax"
          >
            <div class="flex items-center text-[#757B82]">
              <div class="text-[#757B82]">（{{ $t('components.rightPriceDetails.additionalChargesTitle') }}）</div>
              <div class="flex items-baseline gap-[2px]">
                <div class="text-[14px]">{{ currency }}</div>
                <div class="text-[14px]">{{ props.rpInfo?.mandatoryTax }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-[12px] flex items-start gap-[2px]">
          <div class="text-[#FA5151]">*</div>
          <div class="text-[#2F2F2F]">{{ $t('components.rightPriceDetails.exchangeRateDisclaimer') }}</div>
        </div>
      </div>
    </div>
    <div class="pt-[8px] text-[#757B82]">
      {{ $t('components.rightPriceDetails.bookingAgreementPrefix') }}
      <!-- <a
        href="https://hx-mp-res.hitrips.cn/google-hotel-web/proxyTerms.pdf"
        target="_blank"
      >
        《代理使用条款》
      </a>
      和 -->
      <a
        href="https://developer.expediapartnersolutions.com/terms/zh"
        target="_blank"
      >
        {{ $t('components.rightPriceDetails.supplierTerms') }}
      </a>
    </div>
    <div class="grid grid-cols-2 gap-[20px] mt-[20px]">
      <slot></slot>
    </div>
  </div>
</template>
<script setup lang="ts">
import { Image } from '@arco-design/web-vue'
import { HotelDetailRes, HotelRoomInfoVO, CreateOrderQuery, HotelRoomRatePriceVO } from '@/composable/hotel/hotel.d'
import { useOrder } from '@/store'
import BedModal from './bed-modal.vue'
import InfoModal from '@/components/hotel/info-modal.vue'
import { useI18nStore } from '@/store/i18n'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  detailData?: HotelDetailRes
  roomDetail?: HotelRoomInfoVO
  form: Partial<CreateOrderQuery>
  day: number
  startTime: string
  endTime: string
  bedName?: string
  bedGroupOptions: {
    label?: string
    value?: string
  }[]
  rpInfo?: HotelRoomRatePriceVO
}>()
const { locale, t } = useI18n()
const languageObj = computed(() => {
  return useI18nStore().languageObj[locale.value]
})
const currency = computed(() => {
  return languageObj.value?.currency || 'CNY'
})
const orderStore = useOrder()
</script>
<style scoped lang="less"></style>
