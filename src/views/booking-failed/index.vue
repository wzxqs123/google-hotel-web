<template>
  <div
    class="w-[1160px] mx-auto bg-[#fff] pt-[70px] flex items-center justify-center"
    style="min-height: calc(100vh - 332px)"
  >
    <div class="flex flex-col items-center pt-[150px] pb-[36px]">
      <img
        :src="t('common.failureImg')"
        alt=""
        width="204"
      />
      <div class="mt-[77px] mb-[9px] text-[24px] font-bold">订单预订失败</div>
      <div class="text-[#757B82] text-[20px] mb-[24px]">{{ route.query.message }}</div>
      <Button
        type="primary"
        @click="goDetail"
        class="rounded-[6px]"
      >
        重新选择
      </Button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button } from '@arco-design/web-vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const route = useRoute()
const router = useRouter()

const goDetail = () => {
  router.push({
    path: `/${locale.value}/hotel/hotel-detail`,
    query: {
      id: route.query.id,
    },
  })
}
</script>
