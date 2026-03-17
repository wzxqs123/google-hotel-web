<template>
  <div class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px]">
    <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">{{ $t('hotelOrder.hotelPolicies') }}</div>
    <div class="px-[24px] pt-[16px] pb-[20px]">
      <div
        class="mb-[20px]"
        v-if="props.policies?.checkin?.beginTime || props.policies?.checkin?.instruction || props.policies?.checkin?.minAge"
      >
        <div class="font-[700] text-[16px] mb-[10px]">{{ $t('hotelDetail.checkin') }}</div>
        <div v-if="props.policies?.checkin?.beginTime">
          {{
            $t('hotelDetail.checkinTimeRange', {
              beginTime: props.policies?.checkin?.beginTime || '-',
              endTime: props.policies?.checkin?.endTime || '-',
            })
          }}
        </div>
        <DynamicHtml
          :html="props.policies?.checkin?.instructions"
          v-if="props.policies?.checkin?.instructions"
        ></DynamicHtml>
        <div v-if="typeof props.policies?.checkin?.minAge === 'number'">
          {{
            $t('hotelDetail.minAgeRequirement', {
              minAge: props.policies?.checkin?.minAge,
            })
          }}
        </div>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.policies?.checkout?.time || props.policies?.checkout?.instructions"
      >
        <div class="font-[700] text-[16px] mb-[10px]">{{ $t('hotelDetail.checkout') }}</div>
        <div v-if="props.policies?.checkout?.time">
          {{
            $t('hotelDetail.checkoutBefore', {
              time: props.policies?.checkout?.time || '-',
            })
          }}
        </div>
        <DynamicHtml
          :html="props.policies?.checkout?.instructions"
          v-if="props.policies?.checkout?.instructions"
        ></DynamicHtml>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.policies?.specialInstructions"
      >
        <div class="font-[700] text-[16px] mb-[10px]">{{ $t('hotelDetail.specialInstructions') }}</div>
        <div>{{ props.policies?.specialInstructions }}</div>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.policies?.accessMethod"
      >
        <div class="font-[700] text-[16px] mb-[10px]">{{ $t('hotelDetail.accessMethod') }}</div>
        <div>
          {{ props.policies?.accessMethod }}
        </div>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.policies?.pets"
      >
        <div class="font-[700] text-[16px] mb-[10px]">{{ $t('hotelDetail.pets') }}</div>
        <div
          v-for="item in props.policies?.pets"
          :key="item"
        >
          {{ item }}
        </div>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.policies?.childrenPolicy"
      >
        <div class="font-[700] text-[16px] mb-[10px]">{{ $t('hotelDetail.childrenAndExtraBeds') }}</div>
        <div>
          {{ props.policies?.childrenPolicy }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { HotelPoliciesVO } from '@/composable/hotel/hotel.d'
import DynamicHtml from '@/components/dynamic-html.vue'

const props = defineProps<{
  policies: HotelPoliciesVO
}>()
</script>
