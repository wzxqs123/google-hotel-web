<template>
  <LayoutHeader class="header">
    <div class="mx-auto w-[1160px] h-[70px] flex items-center justify-between">
      <img
        class="h-[26px] cursor-pointer shrink-0"
        :src="t('loginHeader.logo')"
        alt="logo"
        @click="goHome"
      />
      <div class="flex-1 flex items-center justify-between pl-[30px]">
        <div
          class="text-[16px]"
          :class="['path-item', currentRoute === '/' ? 'text-[rgb(var(--arcoblue-6))]' : 'text-[#07080A]']"
          @click="goHome"
        >
          {{ $t('loginHeader.accommodation') }}
        </div>
        <Space :size="30">
          <!-- 语音货币选择 -->
          <LanguageCurrency></LanguageCurrency>
          <div
            class="text-[16px]"
            :class="['path-item', currentRoute === '/personal-center/order-center' ? 'text-[rgb(var(--arcoblue-6))]' : 'text-[#07080A]']"
            @click="goOrderCenter"
          >
            {{ $t('loginHeader.searchOrders') }}
          </div>
        </Space>
      </div>
    </div>
  </LayoutHeader>
</template>
<script setup lang="ts">
import { watch, ref } from 'vue'
import { LayoutHeader, Space, Divider } from '@arco-design/web-vue'
import { useRoute, useRouter } from 'vue-router'
import LanguageCurrency from '@/components/language-currency/index.vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const router = useRouter()
const route = useRoute()

const goHome = () => {
  router.push('/')
}

const goOrderCenter = () => {
  router.push(`/${locale.value}/personal-center/order-center`)
}

const currentRoute = ref('')
watch(
  () => route.fullPath,
  (val) => {
    currentRoute.value = val
  },
  {
    immediate: true,
  }
)
</script>
<style scoped lang="less">
.header {
  position: fixed;
  z-index: 99;
  top: 0;
  left: 0;
  right: 0;
  box-sizing: border-box;
  height: 72px;
  background-color: #fff;
  box-shadow: 0px 1px 16px 0px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e3e5;
  box-sizing: border-box;
  .path-item {
    cursor: pointer;
    &:hover {
      color: rgb(var(--arcoblue-6));
    }
  }
}
</style>
