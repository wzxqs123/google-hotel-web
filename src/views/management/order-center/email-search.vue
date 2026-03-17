<template>
  <div class="mt-[100px] flex justify-center">
    <!-- 搜索订单页面 -->
    <div v-if="!verified">
      <div class="py-[40px] flex justify-center">
        <div class="w-[740px] bg-[#fff] rounded-[12px] p-[32px] box-bg">
          <div class="text-[20px] font-bold mb-[8px]">{{ $t('order.searchOrderTitle') }}</div>
          <div class="text-[#3872E4] text-[14px] mb-[8px] font-bold">{{ $t('order.useEmailSearch') }}</div>

          <div class="text-[16px] text-[#333333] mb-[16px]">{{ $t('order.emailSearchStep1') }}</div>

          <div class="flex gap-[12px] mb-[24px] items-center">
            <Input
              v-model="emailForm.email"
              :placeholder="$t('order.emailPlaceholder')"
              size="large"
              :disabled="codeSent"
              class="flex-1 rounded-[12px] w-[600px] h-[56px]"
            />
            <Button
              v-if="!codeSent"
              type="primary"
              size="large"
              @click="sendVerificationCode"
              :loading="sendingCode"
              class="w-[184px] h-[56px] rounded-[8px] text-[20px]"
            >
              {{ $t('order.getVerificationCode') }}
            </Button>
            <Button
              v-else
              size="large"
              class="w-[184px] h-[56px] rounded-[8px] text-[20px]"
              :disabled="countdown > 0"
              @click="resendCode"
            >
              {{ countdown > 0 ? $t('order.resendCountdown', { count: countdown }) : $t('order.resend') }}
            </Button>
          </div>

          <template v-if="codeSent">
            <div class="text-[16px] text-[#2F2F2F] mb-[16px]">{{ $t('order.emailSearchStep2') }}</div>

            <div class="flex gap-[8px] mb-[24px]">
              <Input
                v-for="(code, index) in verificationCode"
                :key="index"
                v-model="verificationCode[index]"
                size="large"
                class="w-[56px] h-[56px] text-center text-[20px] font-bold rounded-[12px]"
                :input-attrs="{
                  class: 'text-center',
                }"
                maxlength="1"
                @input="handleCodeInput(index)"
                @keydown="handleKeyDown($event, index)"
                :ref="(el) => (codeInputRefs[index] = el)"
              />
            </div>

            <Button
              type="primary"
              size="large"
              @click="submitVerification"
              :loading="verifying"
              class="w-[184px] h-[56px] rounded-[8px] bg-[#3872E4] text-[20px]"
            >
              {{ $t('order.search') }}
            </Button>
          </template>
        </div>
      </div>
    </div>

    <!-- 订单列表页面 -->
    <div
      v-else
      class="px-[24px] pb-[24px] pt-[8px] rounded-[12px] w-[1160px] mb-[50px]"
    >
      <div class="flex w-full items-center text-[16px] pt-[10px]">
        <text
          class="cursor-pointer"
          @click="goOrderCenter"
          >{{ $t('order.searchOrder') }}</text
        >
        > <text class="text-[#3872E4]">{{ $t('order.searchResult') }}</text>
      </div>

      <div class="mt-[24px]">
        <div
          class="mb-[24px] border-[1px] border-[#E2E3E5] rounded-[12px] hover:shadow-lg"
          v-for="orderItem in data"
          :key="orderItem.orderId"
        >
          <div class="px-[24px] h-[60px] flex items-center justify-between box-border border-b-[1px] border-[#E2E3E5]">
            <Space class="flex-auto">
              <template #split>
                <Divider
                  direction="vertical"
                  :margin="4"
                />
              </template>
              <div>{{ $t('order.orderNumber') }}：{{ orderItem.orderId }}</div>
              <div v-if="orderItem.itineraryId">{{ $t('order.itineraryCode') }}：{{ orderItem.itineraryId }}</div>
              <div>{{ $t('order.bookingDate') }}：{{ orderItem.createTime }}</div>
            </Space>
            <div class="shrink-0">
              <div
                :style="getStyle(orderItem.status)"
                class="h-[30px] px-[10px] leading-[30px] font-bold text-center rounded-[3px] flex items-center"
              >
                {{ getOrderStatusName(orderItem.status) }}
                <div
                  v-if="orderItem.status === Status.Paying && orderItem.createTime"
                  class="ml-[4px]"
                >
                  <Countdown
                    :value="new Date(orderItem.createTime).getTime() + 15 * 60 * 1000"
                    format="mm:ss"
                    :now="Date.now()"
                    start
                    @finish="handleFinish(orderItem)"
                    :value-style="{ color: '#F33F3E', fontSize: '14px', fontWeight: 'bold' }"
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            class="py-[20px] px-[24px] flex items-stretch gap-[12px] cursor-pointer"
            @click="goDetail(orderItem.orderId)"
          >
            <div class="w-[120px] h-[120px] shrink-0 rounded-[12px] overflow-hidden">
              <Image
                :src="orderItem.hotel?.imageUrl?.['70px']?.href"
                fit="cover"
                width="100%"
                height="100%"
                :preview="false"
              />
            </div>

            <div class="flex-auto flex flex-col justify-between">
              <div>
                <div class="text-[#2F2F2F] text-[16px] font-bold mb-[8px]">{{ orderItem.hotel?.name }}</div>
                <div
                  class="text-[#757B82] mb-[8px]"
                  v-if="orderItem.hotel?.address"
                >
                  {{ orderItem.hotel?.address }}
                </div>
                <Space>
                  <template #split>
                    <Divider
                      direction="vertical"
                      :margin="4"
                    />
                  </template>
                  <div>
                    <span class="text-[#757B82]">{{ $t('order.checkInOutTime') }}：</span>{{ orderItem.checkIn }} {{ $t('order.to') }} {{ orderItem.checkOut }}
                  </div>
                  <div>{{ orderItem.guestName }}</div>
                  <div>{{ orderItem.roomType }}</div>
                </Space>
              </div>
              <div class="text-[#FF4222] flex items-baseline font-bold">
                <div class="text-[12px]">{{ orderItem?.currency || 'CNY' }}</div>
                <div class="text-[20px]">{{ orderItem.price?.value }}</div>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="loading"
          class="flex items-center justify-center py-[50px]"
        >
          <Spin dot></Spin>
        </div>

        <div
          v-if="!loading && total === 0"
          class="text-center py-[60px]"
        >
          <img
            src="https://hx-mp-res.hitrips.cn/b2b-official-website/empty.png"
            alt=""
            class="mx-auto"
          />
          <div class="text-[#767675] text-[20px] my-[28px]">{{ $t('order.emptySearchResult') }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Spin, Space, Divider, Image, Input, Button, Message, Countdown } from '@arco-design/web-vue'
import { Status, OrderVO } from '@/composable/hotel/hotel.d'
import Pagination from '@/components/pagination/index.vue'
import { PageType } from '@/components/pagination/type'
import { useHotel } from '@/composable/hotel/hotel'
import { useI18nStore } from '@/store/i18n'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

const router = useRouter()
const { sendCaptcha, emailOrderList } = useHotel()
const languageObj = computed(() => {
  return useI18nStore().languageObj[locale.value]
})

const data = ref<OrderVO[]>([])
const loading = ref(false)
const total = ref(0)
const page = ref({
  pageNum: 1,
  pageSize: 10,
})

const verified = ref(false)
const codeSent = ref(false)
const sendingCode = ref(false)
const verifying = ref(false)
const countdown = ref(0)
const emailForm = ref({
  email: '',
  emailCaptcha: '',
})
const verificationCode = ref(['', '', '', '', '', ''])
const codeInputRefs = ref<any[]>([])
let countdownTimer: NodeJS.Timeout | null = null

const { t } = useI18n()

// 发送验证码
const sendVerificationCode = async () => {
  if (!emailForm.value.email) {
    Message.warning(t('order.pleaseEnterEmail'))
    return
  }

  // 验证邮箱格式
  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailReg.test(emailForm.value.email)) {
    Message.warning(t('order.pleaseEnterValidEmail'))
    return
  }

  sendingCode.value = true
  try {
    const res = await sendCaptcha({ email: emailForm.value.email })
    if (res.code == 200) {
      Message.success(t('order.codeSent'))
      codeSent.value = true
      startCountdown()
    } else {
      Message.error(t('order.sendCodeFailed'))
    }
  } finally {
    sendingCode.value = false
  }
}

// 开始倒计时
const startCountdown = () => {
  countdown.value = 54
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
  countdownTimer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(countdownTimer!)
      countdownTimer = null
    }
  }, 1000)
}

// 重新发送验证码
const resendCode = () => {
  if (countdown.value <= 0) {
    sendVerificationCode()
  }
}

// 处理验证码输入
const handleCodeInput = (index: number) => {
  // 只保留数字
  verificationCode.value[index] = verificationCode.value[index].replace(/\D/g, '')

  // 自动跳转到下一个输入框
  if (verificationCode.value[index] && index < 5) {
    codeInputRefs.value[index + 1]?.focus()
  }
}

// 处理键盘事件
const handleKeyDown = (event: KeyboardEvent, index: number) => {
  if (event.key === 'Backspace' && !verificationCode.value[index] && index > 0) {
    codeInputRefs.value[index - 1]?.focus()
  }
}

// 提交验证
const submitVerification = async () => {
  const code = verificationCode.value.join('')
  if (code.length !== 6) {
    Message.warning(t('order.pleaseEnterCompleteCode'))
    return
  }

  verifying.value = true
  try {
    const res = await emailOrderList({
      email: emailForm.value.email,
      emailCaptcha: code,
      pageNum: 1,
      pageSize: page.value.pageSize,
    })

    if (res.code === 200) {
      Message.success(t('order.verifySuccess'))
      emailForm.value.emailCaptcha = code
      verified.value = true
      data.value = res.rows || []
      total.value = res.total || 0
    } else {
      Message.error(t('order.verifyFailed'))
    }
  } finally {
    verifying.value = false
  }
}

// 查询订单列表
// const query = async () => {
//   if (!verified.value || !emailForm.value.emailCaptcha) return

//   loading.value = true
//   try {
//     const res = await emailOrderList({
//       email: emailForm.value.email,
//       emailCaptcha: emailForm.value.emailCaptcha,
//       pageNum: page.value.pageNum,
//       pageSize: page.value.pageSize,
//     })

//     if (res.code === 200) {
//       data.value = res.rows || []
//       total.value = res.total || 0
//     }
//   } finally {
//     loading.value = false
//   }
// }

const getStyle = (val?: Status) => {
  switch (val) {
    case Status.Checking:
      return {
        background: 'rgba(19,171,97,0.14)',
        color: '#13AB61',
      }
    case Status.Completed:
      return {
        background: 'rgba(19,171,97,0.14)',
        color: '#13AB61',
      }
    case Status.Confirming:
      return {
        background: 'rgba(255,93,21,0.14)',
        color: '#FF5D15',
      }
    case Status.Paying:
      return {
        background: 'rgba(243,63,62,0.14)',
        color: '#F33F3E',
      }
    default:
      return {
        background: 'rgba(102,102,102, 0.14)',
        color: '#666666',
      }
  }
}

const getOrderStatusName = (status?: Status) => {
  switch (status) {
    case Status.Canceled:
      return t('order.statusCanceled')
    case Status.Checking:
      return t('order.statusChecking')
    case Status.Completed:
      return t('order.statusCompleted')
    case Status.Confirming:
      return t('order.statusConfirming')
    case Status.Paying:
      return t('order.statusPaying')
    default:
      return ''
  }
}

const handleFinish = (item: any) => {
  item.status = Status.Canceled
}

// const pageChange = (pageObj: PageType) => {
//   page.value.pageNum = pageObj.pageNum
//   page.value.pageSize = pageObj.pageSize
//   query()
// }

const goDetail = (orderId?: string) => {
  if (!orderId) return
  router.push({
    path: `/${locale.value}/hotel/order-detail`,
    query: {
      orderId,
    },
  })
}

onUnmounted(() => {
  if (countdownTimer) {
    clearInterval(countdownTimer)
  }
})

const goOrderCenter = () => {
  router.push(`/${locale.value}/personal-center/order-center`)
}
</script>

<style scoped>
.box-bg {
  background-image: url('https://hx-mp-res.hitrips.cn/ayh-mobile/email-bg.png');
  background-repeat: no-repeat;
  background-position: right top;
  background-size: 336px 220px;
  border: 1px solid #e2e3e5;
}
</style>
