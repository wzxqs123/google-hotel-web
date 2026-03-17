<template>
  <Space
    direction="vertical"
    :size="20"
    fill
  >
    <div
      class="rounded-[12px] bg-[#fff] flex hover:shadow-lg border border-[#E2E3E5] gap-[20px] cursor-pointer"
      v-for="item in props.data"
      :key="item.propertyInfo?.propertyId"
      @click="handleDetail(item)"
    >
      <div class="shrink-0 basis-[240px] h-[210px] rounded-[12px_0_0_12px] overflow-hidden">
        <Image
          :src="item.propertyInfo?.image?.links?.['350px'].href || 'https://hx-mp-res.hitrips.cn/google-hotel-web/img-empty.png'"
          fit="cover"
          height="100%"
          width="100%"
          :preview="false"
        >
          <template #loader>
            <div class="loader-animate"></div>
          </template>
        </Image>
      </div>
      <div class="flex-auto w-0 pt-[24px] pr-[16px] pb-[16px] flex flex-col">
        <div class="text-[20px] font-bold leading-[28px] mb-[8px]">
          {{ item.propertyInfo?.name }}
        </div>
        <div class="flex items-stretch flex-auto h-0">
          <div class="flex-auto">
            <Rate
              v-if="item.propertyInfo?.starRating"
              class="text-[16px] mb-[8px]"
              :model-value="Number(item.propertyInfo?.starRating)"
              allow-half
              readonly
            ></Rate>
            <div class="text-[16px] flex items-center mb-[10px]">
              {{ item.propertyInfo?.address }}
            </div>
            <div
              class="flex items-end gap-[4px]"
              v-if="item.propertyInfo?.rating"
            >
              <div class="relative flex items-baseline text-[#101D36] shrink-0">
                <div class="relative z-20 text-[20px] font-bold">{{ item.propertyInfo?.rating }}</div>
                <div class="relative z-20 ml-[3px] text-[14px]">{{ $t('common.stars') }}</div>
                <div class="absolute bottom-[4px] right-0 left-0 h-[6px] rounded-[3px] score-bg"></div>
              </div>
            </div>
          </div>
          <div class="shrink-0 self-end">
            <div class="text-[#F33F3E] text-right">
              <span
                v-if="languageObj?.currency != 'CNY'"
                class="text-[16px] mr-[8px]"
              >
                {{ $t('hotelList.hotelItem.from') }}
              </span>
              <span class="text-[16px]">{{ languageObj?.currency || 'CNY' }}</span>
              <span class="text-[24px] font-bold">{{ typeof item.lowPrice === 'number' ? item.lowPrice : '-' }}</span>
              <span
                v-if="languageObj?.currency == 'CNY'"
                class="text-[16px]"
              >
                {{ $t('hotelList.hotelItem.from') }}
              </span>
            </div>
            <div class="text-[16px] text-[#333333] text-right">
              {{ $t('hotelList.hotelItem.totalInclTaxes') + (languageObj?.currency || 'CNY') + (typeof item.totalPrice === 'number' ? item.totalPrice : '-') }}
            </div>
            <div class="flex items-center justify-end mt-[4px]">
              <div class="text-[#FFFFFF] bg-[rgb(var(--arcoblue-6))] text-[16px] rounded-[4px] w-[96px] h-[38px] flex items-center justify-center">{{ $t('hotelList.hotelItem.details') }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Space>
</template>

<script setup lang="ts">
import { Space, Image, Rate, Message } from '@arco-design/web-vue'
import { useRouter } from 'vue-router'
import { HotelVO } from '@/composable/hotel/hotel.d'
import { useSearch } from '@/store'
import dayjs from 'dayjs'
import { useI18nStore } from '@/store/i18n'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const languageObj = computed(() => {
  return useI18nStore().languageObj[locale.value]
})
const searchStore = useSearch()
const router = useRouter()
const props = defineProps<{
  data: HotelVO[]
}>()

const handleDetail = (record: HotelVO) => {
  const locationStartTime = searchStore.cacheSearchInfo?.startTime

  // 缓存的日期在今天之前
  if (locationStartTime && dayjs(locationStartTime).isBefore(dayjs().format('YYYY-MM-DD'))) {
    Message.info(t('hotelList.switchedToLatestDate'))
    setTimeout(() => {
      window.location.reload()
    }, 300)
  } else {
    const routeUrl = router.resolve({
      path: `/${locale.value}/hotel/hotel-detail`,
      query: {
        id: record.propertyInfo!.propertyId,
        searchInfo: JSON.stringify(searchStore.cacheSearchInfo),
      },
    })
    window.open(routeUrl.href, '_blank')
  }
}
</script>

<style scoped lang="less">
.score-bg {
  background: linear-gradient(270deg, #4c81eb 0%, rgba(76, 129, 235, 0.37) 100%);
}
:deep(.arco-rate) {
  min-height: auto;
}
</style>
