<template>
  <div class="flex items-center">
    <div class="flex items-center justify-between flex-1">
      <div class="h-[58px] rounded-[12px] w-[338px] overflow-hidden px-[12px] py-[6px] flex items-center border border-[#B4B8BD] gap-[8px]">
        <img
          src="https://hx-mp-res.hitrips.cn/google-hotel-web/position.png"
          alt=""
          class="w-[24px] shrink-0"
        />
        <div class="flex-auto flex flex-col justify-between">
          <div class="text-[#666666]">{{ $t('components.search.destination') }}</div>
          <HotelSearch></HotelSearch>
        </div>
      </div>

      <RangePicker
        v-model="dataTime"
        position="bottom"
        :disabled-date="(current: string | number | Date | dayjs.Dayjs | null | undefined, type: 'start' | 'end') => {return  dayjs(current).isBefore(dayjs().subtract(1, 'day')) || dayjs(current).isAfter(dayjs().add(1, 'year'))}"
      >
        <div class="flex items-center gap-[8px] px-[12px] py-[6px] h-[58px] border border-[#B4B8BD] rounded-[12px] w-[338px] cursor-pointer">
          <img
            src="https://hx-mp-res.hitrips.cn/google-hotel-web/date.png"
            alt=""
            class="w-[24px] shrink-0"
          />
          <div class="flex-auto flex flex-col justify-between">
            <div class="text-[#666666]">{{ $t('components.search.date') }}</div>
            <div class="h-[22px] leading-[22px] text-[#333333] text-[16px]">
              {{
                locale.includes('zh')
                  ? `${searchStore.searchInfo?.startTimeStr} - ${searchStore.searchInfo?.endTimeStr}`
                  : `${dayjs(searchStore.searchInfo?.startTime).format('ddd, MMM D')} - ${dayjs(searchStore.searchInfo?.endTime).format('ddd, MMM D')}`
              }}
            </div>
          </div>
        </div>
      </RangePicker>
      <div class="h-[58px] rounded-[12px] w-[338px] overflow-hidden px-[12px] py-[6px] flex items-center border border-[#B4B8BD] gap-[8px]">
        <img
          src="https://hx-mp-res.hitrips.cn/google-hotel-web/people.png"
          alt=""
          class="w-[24px] shrink-0"
        />
        <div class="flex-auto flex flex-col justify-between">
          <div class="text-[#666666]">{{ $t('components.search.traveler') }}</div>
          <PeopleChoose
            :customerRoomList="searchStore.searchInfo.customerRoomList"
            @save="handlePeopleSave"
          ></PeopleChoose>
        </div>
        <icon-down
          :size="16"
          class="shrink-0 text-[#B4B8BD]"
          :class="searchStore.peopleVisible ? 'rotate-180' : ''"
        />
      </div>
      <div
        class="h-[58px] rounded-[12px] w-[110px] cursor-pointer bg-[rgb(var(--arcoblue-6))] text-white flex items-center justify-center text-[18px] gap-[6px] customShadow"
        @click="handleSearch"
      >
        <icon-search :size="18" />
        {{ $t('components.search.search') }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import dayjs from 'dayjs'
import { WEEK_TEXT_MAP } from '@/composable/constant'
import PeopleChoose from './people-choose.vue'
import HotelSearch from './hotel-search.vue'
import { RangePicker, Message, Button } from '@arco-design/web-vue'
import { ref, watch } from 'vue'
import { useSearch } from '@/store'
import { CustomerRoomList } from '@/composable/hotel/hotel.d'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const searchStore = useSearch()

const emit = defineEmits<{
  (e: 'search'): void
}>()

const dataTime = ref<string[]>([searchStore.searchInfo.startTime as string, searchStore.searchInfo.endTime as string])

const handleSearch = () => {
  searchStore.closeAllTrigger()
  searchStore.cacheSearchInfo = searchStore.searchInfo
  emit('search')
}

watch(dataTime, (val) => {
  if (val[0] == val[1]) return Message.error(t('components.search.checkInAndOutSameDay'))
  searchStore.setSearchInfo({
    startTime: val[0],
    endTime: val[1],
    startTimeStr: dayjs(val[0]).format('MM月DD日') + `(${WEEK_TEXT_MAP[dayjs(val[0]).day()]})`,
    endTimeStr: dayjs(val[1]).format('MM月DD日') + `(${WEEK_TEXT_MAP[dayjs(val[1]).day()]})`,
  })
})
watch([() => searchStore.searchInfo.startTime, () => searchStore.searchInfo.endTime], (value) => {
  dataTime.value = value as string[]
})

const handlePeopleSave = (val: CustomerRoomList[]) => {
  searchStore.setSearchInfo({
    customerRoomList: val,
  })
}
</script>

<style lang="less" scoped>
.customShadow {
  box-shadow: 0px 4px 20px 0px rgba(56, 114, 228, 0.4);
}
</style>
