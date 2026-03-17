<template>
  <div class="bg-[#F5F5F5] text-[16px] text-[#757B82] h-[332px] flex items-center">
    <div class="w-[1160px] mx-auto flex items-center justify-center">
      <div class="basis-[300px] shrink-0">
        <img
          :src="t('loginHeader.logo')"
          alt=""
          class="h-[26px]"
        />
        <!-- <a
          href="https://beian.miit.gov.cn/"
          target="_blank"
          rel="noopener"
          class="flex flex-col mt-[16px] text-[14px] text-[#757B82]"
        >
          <span>©2018-2025 厦门嗨行旅游服务有限公司</span>
          <span>闽ICP备18024540号</span>
        </a> -->
      </div>
      <div class="flex-auto w-0 flex items-start gap-[84px] justify-end">
        <div class="flex flex-col gap-[18px]">
          <div class="text-[#07080A]">{{ $t('hotelDetail.policies') }}</div>
          <div
            @click="goPolicies('/terms-conditions')"
            class="hover:text-[rgb(var(--arcoblue-6))] cursor-pointer"
          >
            {{ $t('footer.termsAndConditions') }}
          </div>
          <div
            @click="goPolicies('/privacy-policy')"
            class="hover:text-[rgb(var(--arcoblue-6))] cursor-pointer"
          >
            {{ $t('footer.privacyPolicy') }}
          </div>
          <div
            @click="goPolicies('/refund-policy')"
            class="hover:text-[rgb(var(--arcoblue-6))] cursor-pointer"
          >
            {{ $t('footer.refundPolicy') }}
          </div>
        </div>
        <div class="flex flex-col gap-[18px]">
          <div class="text-[#07080A]">{{ $t('footer.contactUs') }}</div>
          <div>{{ $t('footer.phone') }} 18559660002</div>
          <div>{{ $t('footer.email') }} 18559660002@163.com</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { locale, t } = useI18n()
const goPolicies = (url: string) => {
  const routeUrl = router.resolve({
    path: `/${locale.value}${url}`,
  })
  window.open(routeUrl.href, '_blank')
}
</script>
