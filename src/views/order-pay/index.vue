<template>
  <div
    class="w-[1160px] mx-auto bg-[#fff] pt-[70px]"
    style="min-height: calc(100vh - 332px)"
  >
    <div class="pb-[40px] pt-[24px] flex items-start gap-[20px]">
      <div class="flex-auto w-0">
        <div class="custom-card mb-[24px]">
          <div class="title">{{ $t('orderPay.title') }}</div>
          <div class="px-[16px] pt-[16px] pb-[30px]">
            <div class="flex flex-wrap items-center gap-[24px] mb-[26px]">
              <div
                v-for="(accItem, accIndex) in accountList"
                :key="accIndex"
                @click="handleAccountClick(accItem)"
              >
                <div
                  class="flex items-center justify-center relative w-[146px] h-[86px] rounded-[8px] border-[2px] border-solid border-[#E2E3E5]"
                  :class="accItem.value === accountSel.value ? '!border-[#3872E4]' : ''"
                >
                  <img
                    class="w-[113px]"
                    src="https://hx-mp-res.hitrips.cn/google-hotel-web/pay-pal.png"
                    alt=""
                  />
                  <div
                    v-if="accItem.value === accountSel.value"
                    class="absolute right-[-1px] top-[-1px]"
                  >
                    <img
                      class="w-[24px]"
                      src="https://hx-mp-res.hitrips.cn/google-hotel-web/pay-pal-sel.png"
                      alt=""
                    />
                  </div>
                </div>
                <div class="mt-[8px] text-center text-[16px] text-[#333] leading-[22px]">{{ accItem.label }}</div>
              </div>
            </div>

            <!-- 空账号选项 -->
            <div v-if="accountSel.value === 'paypal'">
              <div class="mb-[12px] text-[16px] text-[#333] leading-[20px] font-bold">
                <div>PayPal</div>
                <div>{{ $t('orderPay.whatHappensNext') }}</div>
              </div>

              <ul class="text-[#373D45] leading-[20px] mb-[16px]">
                <li><span class="mr-[5px]">・</span>{{ $t('orderPay.paypalStep1') }}</li>
                <li><span class="mr-[5px]">・</span>{{ $t('orderPay.paypalStep2') }}</li>
                <li><span class="mr-[5px]">・</span>{{ $t('orderPay.paypalStep3') }}</li>
              </ul>

              <div class="flex items-center gap-[8px] mb-[14px]">
                <Switch
                  v-model="isKeepPayPal"
                  @change="handleKeepPayPalChange"
                />
                <div class="text-[16px] text-[#2F2F2F] leading-[22px]">{{ $t('orderPay.savePayPalPrompt') }}</div>
              </div>

              <div class="text-[16px] text-[#2F2F2F] leading-[22px] mb-[24px]">{{ $t('orderPay.loginPrompt') }}</div>

              <Button
                type="primary"
                class="w-[280px] h-[56px] rounded-[8px] text-[18px]"
                @click="handleLoginAccount"
              >
                {{ $t('orderPay.loginToPayPal') }}
              </Button>
            </div>
            <div v-else>
              <div class="mb-[16px] text-[16px] text-[#333] leading-[20px] font-bold">
                <div>PayPal</div>
              </div>
              <div class="flex items-center gap-[24px] mb-[16px] leading-[20px]">
                <div class="text-[16px] text-[#333]">
                  {{ accountSel.label }}
                </div>
                <div class="text-[16px] text-[#F33F3E]">移除</div>
              </div>
              <div class="text-[#373D45] leading-[20px]">已登录账号，请继续完成预定。</div>
            </div>
            <div class="flex p-[16px] gap-[8px] mt-[16px] bg-[rgba(243,63,62,0.12)] rounded-[12px]">
              <div class="shrink-0 flex items-center h-[24px]">
                <img
                  class="w-[20px]"
                  src="https://hx-mp-res.hitrips.cn/google-hotel-web/error-tip.png"
                  alt=""
                />
              </div>
              <div>
                <div class="text-[16px] text-[#333] font-bold">PayPal付款未完成。</div>
                <div class="text-[#333]">请检查您的借记卡/信用卡是否过期或错误</div>
                <!-- <div class="text-[#333]">请登录你的PayPal帐号并完成付款</div> -->
              </div>
            </div>
          </div>
        </div>
      </div>
      <RightPriceDetails :detailData="detailData">
        <Button
          type="primary"
          class="flex-1 max-w-[184px] rounded-[8px] h-[56px] text-[18px]"
          long
          :disabled="loading"
          @click="handleSave"
        >
          {{ $t('orderPay.completeBooking') }}
        </Button>
      </RightPriceDetails>
    </div>
  </div>
  <div
    v-if="loading"
    class="fixed top-0 left-0 right-0 bottom-0 flex items-center justify-center"
  >
    <div class="flex flex-col items-center justify-center w-[108px] h-[108px] rounded-[8px] bg-[#fff] shadow-[0px_6px_16px_0px_rgba(34,34,37,0.15)]">
      <Spin :size="40"></Spin>
      <div class="mt-[-5px] text-[#333]">付款确认中</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Button, Message, Switch, Spin } from '@arco-design/web-vue'
import { ref, onMounted } from 'vue'
import { useHotel } from '@/composable/hotel/hotel'
import { OrderDetailRes } from '@/composable/hotel/hotel.d'
import RightPriceDetails from '@/components/right-price-details/index.vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const { getOrderDetail } = useHotel()
const route = useRoute()
const router = useRouter()
const loading = ref(false)
const isKeepPayPal = ref(false)
const accountSel = ref({ label: 'PayPal', value: 'paypal' })
const accountList = ref([
  { label: '15948552028@163.com', value: '15948552028@163.com' },
  { label: 'PayPal', value: 'paypal' },
])
const detailData = ref<OrderDetailRes>()

onMounted(() => {})
const handleLoginAccount = () => {
  Message.info(t('common.comingSoon'))
}
const handleSave = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    // router.replace({
    //   path: `/${locale.value}/hotel/booking-failed`,
    //   query: {
    //     // message: res.errorMsg,
    //     message: '该酒店房型库存已更新，请重新尝试，我是失败的原因',
    //     id: form.value.propertyId,
    //   },
    // })
  }, 3000)
}
const handleKeepPayPalChange = () => {
  if (isKeepPayPal.value) {
    Message.success('已开启')
  } else {
    Message.success('已关闭')
  }
}
const handleAccountClick = (accountItem: { label: string; value: string }) => {
  accountSel.value = accountItem
}
const getDetail = () => {
  getOrderDetail(route.query.orderId as string).then((res) => {
    detailData.value = res.data
  })
}
onMounted(() => {
  getDetail()
})
</script>

<style scoped lang="less">
.custom-card {
  border: 1px solid #e2e3e5;
  border-radius: 12px;
  .title {
    height: 60px;
    line-height: 60px;
    padding: 0 24px;
    box-sizing: border;
    border-bottom: 1px solid #e2e3e5;
    font-weight: 700;
    font-size: 20px;
    color: #07080a;
  }
}
</style>
