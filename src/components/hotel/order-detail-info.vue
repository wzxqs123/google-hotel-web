<!--
 * @Author: Czy 1162306744@qq.com
 * @Date: 2025-12-05 09:54:25
 * @LastEditors: Czy 1162306744@qq.com
 * @LastEditTime: 2025-12-05 09:55:29
 * @FilePath: /google-hotel-web/src/components/hotel/order-detail-info.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="border-[1px] border-[#E2E3E5] rounded-[12px] mt-[24px]">
    <div class="h-[60px] flex items-center px-[24px] box-border border-b-[1px] border-b-[E2E3E5] text-[20px]">{{ $t('hotelDetail.importantInformation') }}</div>
    <div class="px-[24px] pt-[16px] pb-[20px]">
      <div
        class="mb-[20px]"
        v-if="props.fees?.mandatory"
      >
        <div class="font-[700] text-[16px] mb-[10px]">{{ $t('hotelDetail.fees') }}</div>
        <DynamicHtml :html="props.fees?.mandatory"></DynamicHtml>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.fees?.optional"
      >
        <div class="font-[700] text-[16px] mb-[10px]">{{ $t('hotelDetail.otherItems') }}</div>
        <DynamicHtml :html="props.fees?.optional"></DynamicHtml>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.fees?.knowBeforeYouGo"
      >
        <div class="font-[700] text-[16px] mb-[10px]">{{ $t('hotelDetail.youShouldKnow') }}</div>
        <DynamicHtml :html="props.fees?.knowBeforeYouGo"></DynamicHtml>
      </div>
      <div
        class="mb-[20px]"
        v-if="props.fees?.generals && props.fees?.generals.length > 0"
      >
        <div class="font-[700] text-[16px] mb-[10px]">{{ $t('hotelDetail.otherNotes') }}</div>
        <div
          v-for="item in props.fees?.generals"
          :key="item"
        >
          {{ item }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { HotelFeesVO } from '@/composable/hotel/hotel.d'
import DynamicHtml from '@/components/dynamic-html.vue'

const props = defineProps<{
  fees: HotelFeesVO
}>()
</script>
