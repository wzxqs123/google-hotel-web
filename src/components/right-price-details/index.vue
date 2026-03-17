<template>
  <div class="basis-[380px] shrink-0">
    <div class="border border-[#E2E3E5] rounded-[12px] pt-[16px] px-[16px] pb-[16px] mb-[12px]">
      <div class="flex items-stretch gap-[20px] mb-[12px]">
        <div class="basis-[82px] shrink-0 rounded-[4px] overflow-hidden">
          <Image
            :src="props.detailData?.hotel?.imageUrl?.['70px']?.href || 'https://hx-mp-res.hitrips.cn/google-hotel-web/img-empty.png'"
            fit="cover"
            width="100%"
            height="100%"
            :preview="false"
          >
            <template #loader>
              <img
                width="82"
                src="https://hx-mp-res.hitrips.cn/google-hotel-web/img-empty.png"
                style="filter: blur(5px)"
              />
            </template>
          </Image>
        </div>
        <div class="flex-auto w-0">
          <div
            class="text-[16px] font-bold mb-[4px] cursor-pointer"
            @click="goHotelDetail(props.detailData?.propertyId)"
          >
            {{ props.detailData?.hotel?.name }}<icon-right />
          </div>
          <div
            class="text-[#767675] mb-[4px]"
            v-if="props.detailData?.hotel?.address"
          >
            {{ props.detailData?.hotel?.address }}
          </div>
          <div
            class="flex items-end gap-[4px]"
            v-if="props.detailData?.rating"
          >
            <div class="relative flex items-baseline text-[#101D36] shrink-0">
              <div class="relative z-20 text-[20px] font-bold">{{ props.detailData?.rating }}</div>
              <div class="relative z-20 ml-[3px] text-[14px]">{{ $t('common.stars') }}</div>
              <div class="absolute bottom-[4px] right-0 left-0 h-[6px] rounded-[3px] score-bg"></div>
            </div>
          </div>
        </div>
      </div>
      <div class="text-[16px] font-bold">{{ props.detailData?.rooms?.[0]?.type }}</div>
      <div
        class="text-[#373D45] mb-[8px]"
        v-if="props.detailData?.rooms?.[0]?.bedGroups && props.detailData?.rooms?.[0]?.bedGroups.length > 0"
      >
        <span v-if="props.detailData?.rooms?.[0]?.area"> {{ props.detailData?.rooms?.[0]?.area }}{{ $t('order.squareMeters') }} </span>
        <span
          v-if="props.detailData?.rooms?.[0]?.occupancy"
          class="mx-[8px]"
        >
          |
        </span>
        <span v-if="props.detailData?.rooms?.[0]?.occupancy">{{ $t('order.canAccommodate', { num: props.detailData?.rooms?.[0]?.occupancy }) }} </span>
        <span
          v-if="props.detailData?.rooms?.[0]?.bedGroups && props.detailData?.rooms?.[0]?.bedGroups.length > 0"
          class="mx-[8px]"
        >
          |
        </span>
        <span v-if="props.detailData?.rooms?.[0]?.bedGroups && props.detailData?.rooms?.[0]?.bedGroups.length > 0">{{ props.detailData?.rooms?.[0]?.bedGroups?.join('、') }} </span>
      </div>
      <div class="mb-[8px]">
        <div class="text-[#757B82]">{{ $t('order.checkInOutTime') }}</div>
        <div>{{ $t('order.checkInOutTime') }}：{{ props.detailData?.checkIn }} {{ $t('order.to') }} {{ props.detailData?.checkOut }}</div>
      </div>
      <div class="">
        <div class="text-[#757B82]">{{ $t('order.meals') }}</div>
        <div>{{ props.detailData?.rooms?.[0]?.meals && props.detailData?.rooms?.[0]?.meals.length ? props.detailData?.rooms?.[0]?.meals.join(' ') : $t('order.noMeals') }}</div>
      </div>
    </div>
    <div class="border-[1px] rounded-[12px] border-[#E2E3E5] overflow-hidden">
      <div class="border-b-[1px] border-solid border-[#E2E3E5] box-border px-[20px] py-[8px] h-[58px] flex items-center text-[16px] font-bold">{{ $t('order.priceDetails') }}</div>
      <div class="py-[16px] px-[16px]">
        <div class="mb-[8px]">
          <div class="flex items-center justify-between">
            <div class="text-[#373D45]">
              <div v-if="props.detailData?.checkOut && props.detailData?.checkIn">
                {{ $t('order.roomsNights', { rooms: props.detailData?.rooms!.length, nights: dayjs(props.detailData.checkOut).diff(props.detailData.checkIn, 'day') }) }}
              </div>
            </div>
            <div class="flex items-baseline gap-[2px] text-[#373D45]">
              <div>{{ props.detailData?.currency }}</div>
              <div>{{ props.detailData?.priceInfo?.roomRate }}</div>
            </div>
          </div>
          <div class="flex items-center justify-between">
            <div class="text-[#373D45]">
              <div class="">{{ $t('order.averagePricePerRoomPerNight') }}</div>
            </div>
            <div class="flex items-baseline gap-[2px] text-[#373D45]">
              <div>{{ props.detailData?.currency }}</div>
              <div>{{ props.detailData?.priceInfo?.roomDaysAveragePrice }}</div>
            </div>
          </div>
          <template
            v-for="dayItem in props.detailData?.priceInfo?.dayPriceDetail"
            :key="dayItem.date"
          >
            <div class="flex items-baseline justify-between text-[12px] text-[#757B82]">
              <div class="">
                {{ dayItem.date }}
              </div>
              <div class="flex items-baseline gap-[2px]">
                <div>{{ props.detailData?.currency }}</div>
                <div class="">{{ dayItem.roomRate }}</div>
              </div>
            </div>
          </template>
          <div
            class="flex items-baseline justify-between text-[12px] text-[#757B82]"
            v-if="props.detailData?.priceInfo?.roomExclusive"
          >
            <div class="">{{ $t('order.additionalFees') }}</div>
            <div class="flex items-baseline gap-[2px]">
              <div>{{ props.detailData?.currency }}</div>
              <div class="">{{ props.detailData?.priceInfo?.roomExclusive }}</div>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between mb-[8px]">
          <div class="text-[16px] text-[#373D45] flex items-center gap-[4px]">
            {{ $t('order.taxesAndServiceFees') }}
            <InfoModal :title="$t('order.taxesAndServiceFees')"> {{ $t('order.taxesNote') }} </InfoModal>
          </div>
          <div class="flex items-baseline gap-[2px] text-[#373D45]">
            <div>{{ props.detailData?.currency }}</div>
            <div>{{ props.detailData?.priceInfo?.taxFee || 0 }}</div>
          </div>
        </div>
        <!-- 附加费用 -->
        <div
          class="flex items-center justify-between mb-[8px]"
          v-if="props.detailData?.priceInfo?.exclusive"
        >
          <div class="text-[#373D45]">{{ $t('order.additionalFees') }}</div>
          <div class="flex items-baseline gap-[2px] text-[#373D45]">
            <div>{{ props.detailData?.currency }}</div>
            <div class="">{{ props.detailData?.priceInfo?.exclusive }}</div>
          </div>
        </div>
        <!-- 额外费用（酒店到店收取） -->
        <div
          class="flex items-center justify-between mb-[8px]"
          v-if="props.detailData?.priceInfo?.mandatoryFee"
        >
          <div class="text-[#373D45]">
            {{ $t('order.extraFees') }}
            <div class="text-[#757B82] text-[12px]">{{ $t('order.payAtHotel') }}</div>
          </div>
          <div class="flex items-baseline gap-[2px] text-[#373D45]">
            <div>{{ props.detailData?.currency }}</div>
            <div>{{ props.detailData?.priceInfo?.mandatoryFee }}</div>
          </div>
        </div>
        <!-- 度假费用（酒店到店收取） -->
        <div
          class="flex items-center justify-between mb-[8px]"
          v-if="props.detailData?.priceInfo?.resortFee"
        >
          <div class="text-[#373D45]">
            {{ $t('order.resortFees') }}
            <div class="text-[#757B82] text-[12px]">{{ $t('order.payAtHotel') }}</div>
          </div>
          <div class="flex items-baseline gap-[2px] text-[#373D45]">
            <div>{{ props.detailData?.currency }}</div>
            <div>{{ props.detailData?.priceInfo?.resortFee }}</div>
          </div>
        </div>
        <!-- 额外税款 -->
        <div
          class="flex items-center justify-between mb-[8px]"
          v-if="props.detailData?.priceInfo?.mandatoryTax"
        >
          <div class="text-[#373D45]">
            {{ $t('order.extraTaxes') }}
            <div class="text-[#757B82] text-[12px]">{{ $t('order.payAtHotel') }}</div>
          </div>
          <div class="flex items-baseline gap-[2px] text-[#373D45]">
            <div>{{ props.detailData?.currency }}</div>
            <div>{{ props.detailData?.priceInfo?.mandatoryTax }}</div>
          </div>
        </div>

        <div class="my-[12px] border-t-[1px] border-dotted border-[#D8D8D8]"></div>
        <div class="flex items-center justify-between">
          <div class="text-[16px] text-[#373D45]">{{ $t('order.totalPrice') }}</div>
          <div class="flex items-baseline gap-[2px] font-bold">
            <div class="text-[16px]">{{ props.detailData?.currency }}</div>
            <div class="text-[24px]">{{ props.detailData?.priceInfo?.totalPrice }}</div>
          </div>
        </div>
        <div class="text-[14px] text-[#757B82] flex justify-end mb-[8px]">{{ $t('order.inclTaxesAndFees') }}</div>
        <div class="">
          <div class="flex items-center justify-between text-[#F33F3E] mb-[7px]">
            <div class="text-[16px] text-[#373D45]">{{ $t('order.payNow') }}</div>
            <div class="flex items-baseline gap-[2px]">
              <!-- <div class="text-[16px]">CNY</div> -->
              <div class="text-[16px]">{{ props.detailData?.currency }}</div>
              <div class="text-[16px]">{{ props.detailData?.priceInfo?.paymentPrice }}</div>
            </div>
          </div>

          <div
            class="flex items-center justify-between"
            v-if="typeof props.detailData?.priceInfo?.payOnDelivery === 'number' && props.detailData?.priceInfo?.payOnDelivery > 0"
          >
            <div class="text-[16px] text-[#373D45]">{{ $t('order.payOnArrival') }}</div>
            <div class="flex items-center text-[#373D45]">
              <div class="text-[#757B82]">{{ `（${$t('order.approx')}${props.detailData?.priceInfo?.localPayOnDeliveryUnit}${props.detailData?.priceInfo?.localPayOnDelivery}）` }}</div>
              <div class="flex items-baseline gap-[2px] text-[#373D45]">
                <div class="text-[16px]">{{ props.detailData?.currency }}</div>
                <div class="text-[16px]">{{ props.detailData?.priceInfo?.payOnDelivery }}</div>
              </div>
            </div>
          </div>
          <div
            class="flex items-center justify-end"
            v-if="props.detailData?.priceInfo?.mandatoryFee"
          >
            <div class="flex items-center text-[#757B82]">
              <div class="text-[#757B82]">（{{ $t('order.extraFees') }}）</div>
              <div class="flex items-baseline gap-[2px]">
                <div>{{ props.detailData?.currency }}</div>
                <div class="">{{ props.detailData?.priceInfo?.mandatoryFee }}</div>
              </div>
            </div>
          </div>
          <div
            class="flex items-center justify-end"
            v-if="props.detailData?.priceInfo?.resortFee"
          >
            <div class="flex items-center text-[#757B82]">
              <div class="text-[#757B82]">（{{ $t('order.resortFees') }}）</div>
              <div class="flex items-baseline gap-[2px]">
                <div>{{ props.detailData?.currency }}</div>
                <div class="">{{ props.detailData?.priceInfo?.resortFee }}</div>
              </div>
            </div>
          </div>
          <div
            class="flex items-center justify-end"
            v-if="props.detailData?.priceInfo?.mandatoryTax"
          >
            <div class="flex items-center text-[#757B82]">
              <div class="text-[#757B82]">（{{ $t('order.extraTaxes') }}）</div>
              <div class="flex items-baseline gap-[2px]">
                <div>{{ props.detailData?.currency }}</div>
                <div class="">{{ props.detailData?.priceInfo?.mandatoryTax }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="mt-[12px] flex items-start gap-[2px]">
          <div class="text-[#FA5151]">*</div>
          <div class="text-[#2F2F2F]">{{ $t('order.currencyNote') }}</div>
        </div>
      </div>
    </div>
    <div class="pt-[8px] text-[#757B82]">
      {{ $t('order.agreeToTerms') }}
      <!-- <a
            href="https://hx-mp-res.hitrips.cn/google-hotel-web/proxyTerms.pdf"
            target="_blank"
          >
            {{ $t('order.proxyTerms') }}
          </a>
          {{ $t('order.and') }} -->
      <a
        href="https://developer.expediapartnersolutions.com/terms/zh"
        target="_blank"
      >
        {{ $t('order.supplierTerms') }}
      </a>
    </div>
    <div class="flex items-center gap-[12px] mt-[20px]">
      <slot></slot>
    </div>
  </div>
</template>
<script setup lang="ts">
import { Image } from '@arco-design/web-vue'
import { OrderDetailRes } from '@/composable/hotel/hotel.d'
import dayjs from 'dayjs'
import InfoModal from '@/components/hotel/info-modal.vue'
import { useI18n } from 'vue-i18n'

const props = defineProps<{
  detailData?: OrderDetailRes
}>()
const { locale, t } = useI18n()
const router = useRouter()
const goHotelDetail = (hotelId?: string) => {
  router.push({
    path: `/${locale.value}/hotel/hotel-detail`,
    query: {
      id: hotelId,
      from: 'order-detail',
    },
  })
}
</script>
<style scoped lang="less">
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
