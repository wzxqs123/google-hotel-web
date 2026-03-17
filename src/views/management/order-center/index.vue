<template>
  <div class="border-[1px] border-[#E2E3E5] px-[24px] pb-[24px] pt-[8px] rounded-[12px]">
      <div class="flex w-full items-center justify-between px-[16px] pb-[16px] pt-[10px] border-b-[1px] border-[#E2E3E5]">
        <text class="font-bold text-[20px]">{{ $t('order.myOrders') }}</text>
        <div
          class="text-[16px] text-[#3872E4] cursor-pointer flex items-center"
          @click="handleSearchOrder"
        >
          <img
            src="https://hx-mp-res.hitrips.cn/google-hotel-web/search-order.png"
            class="w-[20px] h-[20px]"
            alt=""
          />
          {{ $t('order.cantFindOrder') }}
        </div>
      </div>
      <Tabs
        @change="(val)=>tabChange(val as string)"
        default-active-key="all"
      >
        <TabPane
          v-for="item in tabItems"
          :key="item.key"
          :title="item.title"
        ></TabPane>
      </Tabs>
      <div class="">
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
              <div>{{ $t('order.orderNumber') }}：{{ orderItem.orderId }} </div>
              <div v-if="orderItem.itineraryId">{{ $t('order.itineraryCode') }}：{{ orderItem.itineraryId }} </div>
              <div>{{ $t('order.bookingDate') }}：{{ orderItem.createTime }} </div>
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
             
                  <a-countdown
                    :value="new Date(orderItem.createTime).getTime() + 15 * 60 * 1000"
                    format="mm:ss"
                    :now="Date.now()"
                    start
                    @finish="handleFinish(orderItem)"
                    :value-style="{ color: '#F33F3E',fontSize: '14px',fontWeight: 'bold' }"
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
                  <div><span class="text-[#757B82]">{{ $t('order.checkInOutTime') }}：</span>{{ orderItem.checkIn }} {{ $t('order.to') }} {{ orderItem.checkOut }}</div>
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
          class="flex items-center justify-center py-[60px]"
        >
          <img
            src="https://hx-mp-res.hitrips.cn/google-hotel-web/no-order.png"
            alt=""
            class="w-[160px]"
          />
          <div class="ml-[34px]">
            <div class="text-[20px] text-[#333333] mt-[18px]">{{ $t('order.emptyOrderTip') }}</div>
            <div
              class="cursor-pointer w-[184px] h-[56px] bg-[#3872E4] text-[20px] text-[#fff] rounded-[8px] flex items-center justify-center mt-[24px]"
              @click="handleSearchOrder"
            >
              {{ $t('order.searchOrder') }}
            </div>
          </div>
        </div>
        <div class="flex justify-end">
          <Pagination
            :total="total"
            :page="page"
            @pageChange="pageChange"
          ></Pagination>
        </div>
      </div>
    </div>
</template>

<script setup lang="ts">
import { Tabs, TabPane, Spin, Space, Divider, Image } from '@arco-design/web-vue'
import { OrderListQuery, Status, OrderVO } from '@/composable/hotel/hotel.d'
import Pagination from '@/components/pagination/index.vue'
import { PageType } from '@/components/pagination/type'
import { useHotel } from '@/composable/hotel/hotel'
import { useI18nStore } from '@/store/i18n'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

const router = useRouter()
const { visitorIdOrderList } = useHotel()
const languageObj = computed(() => {
  return useI18nStore().languageObj[locale.value]
})
const { t } = useI18n()

const tabItems = computed(() => [
  {
    title: t('order.tabAll'),
    key: 'all',
  },
  {
    title: t('order.tabPaying'),
    key: Status.Paying,
  },
  {
    title: t('order.tabConfirming'),
    key: Status.Confirming,
  },
  {
    title: t('order.tabChecking'),
    key: Status.Checking,
  },
  {
    title: t('order.tabCompleted'),
    key: Status.Completed,
  },
  {
    title: t('order.tabCanceled'),
    key: Status.Canceled,
  },
])
import { useUserStore } from '@/store'

const userStore = useUserStore()
const data = ref<OrderVO[]>([])
const loading = ref(false)
const total = ref(0)
const page = ref({
  pageNum: 1,
  pageSize: 10,
})
const searchForm = ref<OrderListQuery>({
  visitorId: '',
  statusList: [],
})

// 查询订单列表
const query = async () => {
  loading.value = true
  try {
    const res = await visitorIdOrderList({
      ...searchForm.value,
      pageNum: page.value.pageNum,
      pageSize: page.value.pageSize,
    })

    data.value = res.rows || []
    total.value = res.total || 0
  } catch (error) {
    console.error('查询订单失败:', error)
  } finally {
    loading.value = false
  }
}

const tabChange = (key: string | Status) => {
  if (key === 'all') {
    searchForm.value.statusList = []
  } else {
    searchForm.value.statusList = [key as Status]
  }
  page.value.pageNum = 1
  query()
}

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
const pageChange = (pageObj: PageType) => {
  page.value.pageNum = pageObj.pageNum
  page.value.pageSize = pageObj.pageSize
  query()
}

const goDetail = (orderId?: string) => {
  if (!orderId) return
  router.push({
    path: `/${locale.value}/hotel/order-detail`,
    query: {
      orderId,
    },
  })
}

// 点击搜索订单按钮 - 跳转到邮箱验证页面
const handleSearchOrder = () => {

  const routeUrl = router.resolve({
      path: `/${locale.value}/hotel/order-email-search`,
    
    })
    window.open(routeUrl.href, '_blank')


}

onMounted(async () => {
  await userStore.getFingerprint()
  searchForm.value.visitorId = userStore.visitorId
  query()
})
</script>
