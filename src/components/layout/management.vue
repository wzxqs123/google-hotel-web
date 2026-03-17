<template>
  <div
    class="pt-[94px] pb-[20px]"
    style="min-height: calc(100vh - 332px)"
  >
    <div class="mx-auto w-[1160px] flex items-start gap-[20px]">
      <!-- 左边菜单 -->
      <div class="basis-[340px] shrink-0 py-[10px] border border-[#E2E3E5] rounded-[12px]">
        <div
          v-for="tab in manageRouter"
          :key="tab.path"
          class="hover:bg-[rgba(56,114,228,0.08)] font-bold h-[48px] px-[24px] box-border flex items-center gap-[8px] cursor-pointer"
          :class="currentRoute.includes(tab.path) ? 'bg-[rgba(56,114,228,0.08)] font-normal text-[#3872E4] active' : ''"
          @click="tapTab(tab.path)"
        >
          <template v-if="tab.meta?.icon">
            <img
              :src="tab.meta?.icon"
              mode="scaleToFill"
              class="w-[24px]"
              v-if="!currentRoute.includes(tab.path)"
            />

            <img
              :src="tab.meta?.iconSelect"
              mode="scaleToFill"
              class="w-[24px]"
              v-else
            />
          </template>

          {{ $t(tab.meta.titleKey) }}
        </div>
      </div>
      <!-- 右边内容 -->
      <div class="box-border flex-auto w-0">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { manageRouter } from '@/router/manage'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const route = useRoute()
const router = useRouter()
const currentRoute = ref('')

watch(
  () => route.path,
  (val) => {
    currentRoute.value = val as string
  },
  { immediate: true }
)

const tapTab = (path: string) => {
  router.push(`/${locale.value}/personal-center/${path}`)
}
</script>
<style scoped lang="less">
.active {
  position: relative;
  &::before {
    content: '';
    display: block;
    position: absolute;
    top: 0;
    left: -1px;
    width: 2px;
    bottom: 0;
    background-color: @primary-color;
  }
}
</style>
