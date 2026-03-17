<template>
  <ConfigProvider :locale="arcoLocale">
    <Layout
      class="layout"
      @click="searchStore.closeAllTrigger()"
    >
      <LoginHeader v-if="!isHideHeadFooter"></LoginHeader>
      <Scrollbar
        id="basic-demo"
        @scroll="onScroll"
        ref="scrollRef"
        style="height: 100vh; overflow: auto"
      >
        <LayoutContent class="min-w-[1160px] min-h-[100vh]">
          <RouterView v-slot="{ Component }">
            <KeepAlive :include="keepAlivePageName">
              <component :is="Component" />
            </KeepAlive>
          </RouterView>
          <Footer v-if="!isHideHeadFooter"></Footer>
        </LayoutContent>
      </Scrollbar>

      <BackTop
        target-container="#basic-demo"
        :duration="1000"
        :style="{ position: 'absolute', ZIndex: 9999 }"
      >
        <div class="fixed bottom-[50px] right-[32px] w-[50px] h-[50px] rounded-full">
          <img
            src="https://hx-mp-res.hitrips.cn/google-hotel-web/scroll-top.png"
            alt=""
            class="w-full h-full"
          />
        </div>
      </BackTop>
    </Layout>
  </ConfigProvider>
</template>
<script setup lang="ts">
import { watch, ref, onMounted } from 'vue'
import { Layout, LayoutContent, Scrollbar, BackTop, ConfigProvider } from '@arco-design/web-vue'
import LoginHeader from '@/components/login-header/index.vue'
import Footer from './footer.vue'
import { useUserStore, useSearch } from '@/store'
import { useRouter, useRoute } from 'vue-router'
import authStore from '@/auth/auth-store'
import WOW from 'wow.js'
import { scrollInjectionKey } from '@/composable/keys'
import { useI18n } from 'vue-i18n'
import enUS from '@arco-design/web-vue/es/locale/lang/en-us'
import zhCN from '@arco-design/web-vue/es/locale/lang/zh-cn'

const { locale } = useI18n()
// 根据当前 i18n 语言，返回对应的 Arco 语言包
const arcoLocale = computed(() => {
  return locale.value === 'zh-CN' ? zhCN : enUS
})

const userStore = useUserStore()
const searchStore = useSearch()
const router = useRouter()
const route = useRoute()
const routerPath = ref('/')
const scrollRef = ref()
provide(scrollInjectionKey, scrollRef)
const keepAlivePageName = ref<string[]>([])
const isHideHeadFooter = ref(false)

const onScroll = (e: any) => {
  userStore.setScrollTopNum(e.target.scrollTop)
  if (route.meta.initNoBackTop) {
    userStore.setPrevPageScrollTopNum(e.target.scrollTop)
  }
}
const setScroll = (val?: number) => {
  nextTick(() => {
    scrollRef?.value?.scrollTo({ top: val || 0 })
  })
}

watch(
  () => router.currentRoute.value,
  (cur) => {
    console.log('cur', cur)
    routerPath.value = router.currentRoute.value.path
    isHideHeadFooter.value = cur.meta?.isHideHeadFooter as boolean
    if (!!cur?.meta?.keepAlive) {
      keepAlivePageName.value.push(cur.name as string)
      keepAlivePageName.value = [...new Set(keepAlivePageName.value)]
    }

    // 获取当前页是否初始化是否要返回页面顶部
    if (!route?.meta?.initNoBackTop) {
      setScroll()
    } else {
      setScroll(userStore.prevPageScrollTopNum)
    }
  },
  {
    immediate: true,
  }
)

watch(
  () => userStore.isSetBackTop,
  () => {
    if (userStore.isSetBackTop) {
      setScroll(0)
      userStore.updatedIsSetBackTop(false)
    }
  }
)

onMounted(() => {
  const wow = new WOW({
    boxClass: 'wow', // 类名，在用户滚动时显示隐藏的框。
    animateClass: 'animated', // 触发CSS动画的类名称
    offset: 200, // 定义浏览器视口底部与隐藏框顶部之间的距离。当用户滚动并到达此距离时，隐藏的框会显示出来。
    mobile: true, // 在移动设备上打开/关闭WOW.js。
    live: true, // 在页面上同时检查新的WOW元素。
    scrollContainer: '#basic-demo',
  })
  wow.init()
})
</script>
<style src="wow.js/css/libs/animate.css"></style>
<style lang="less" scoped>
.layout {
  position: relative;
  min-height: 100vh;
}
.customer-service-pop {
  box-shadow: 0px 8px 32px 0px rgba(0, 0, 0, 0.16);
  .customer-service-pop-com {
    background: linear-gradient(180deg, #e6fdff 0%, #ffffff 16%);
    box-shadow: 0px -8px 30px 0px rgba(0, 215, 229, 0.15);
    .qr-code-com-bg {
      box-sizing: border-box;
      width: 184px;
      padding: 3px;
      background: linear-gradient(157deg, rgba(110.57522177696228, 255, 255, 1), rgba(255, 255, 255, 1));
      border-radius: 20px;
    }
  }
}
</style>
