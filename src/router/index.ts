import { createRouter, createWebHashHistory, RouteRecordRaw } from 'vue-router'
import { manageRouter } from './manage'
import { SUPPORT_LOCALES, i18n, SupportedLocale } from '@/plugins/i18n'

// 为每种语言生成路由
function generateRoutes(): RouteRecordRaw[] {
  const routes: RouteRecordRaw[] = []
  const localeObj = i18n.global.locale as unknown as Ref<SupportedLocale>
  const locale = localeObj.value
  routes.push({
    path: `/${locale}`,
    component: () => import('@/components/layout/index.vue'),
    children: [
      {
        path: ``,
        name: 'Index',
        component: () => import('@/views/hotel-list/index.vue'),
        meta: { title: '首页', initNoBackTop: true },
      },
      {
        path: 'hotel',
        meta: { title: '酒店' },
        children: [
          {
            path: 'hotel-detail',
            name: 'HotelDetail',
            component: () => import('@/views/hotel-detail/index.vue'),
            meta: { title: '酒店详情', keepAlive: true },
          },
          {
            path: 'hotel-order',
            name: 'HotelOrder',
            component: () => import('@/views/hotel-order/index.vue'),
            meta: { title: '订单预定' },
          },
          {
            path: 'order-pay',
            name: 'OrderPay',
            component: () => import('@/views/order-pay/index.vue'),
            meta: { title: '订单支付' },
          },
          {
            path: 'order-detail',
            name: 'OrderDetail',
            component: () => import('@/views/order-detail/index.vue'),
            meta: { title: '订单详情' },
          },
          {
            path: 'transaction-detail',
            name: 'TransactionDetail',
            component: () => import('@/views/transaction-detail/index.vue'),
            meta: { title: '交易详情' },
          },
          {
            path: 'order-email-search',
            name: 'OrderEmailSearch',
            component: () => import('@/views/management/order-center/email-search.vue'),
            meta: { title: '邮箱搜索订单' },
          },
          {
            path: 'booking-failed',
            name: 'BookingFailed',
            component: () => import('@/views/booking-failed/index.vue'),
            meta: { title: '预定失败' },
          },
        ],
      },
      {
        path: 'personal-center',
        component: () => import('@/components/layout/management.vue'),
        children: manageRouter,
      },
      {
        path: 'terms-conditions',
        name: 'TermsConditions',
        component: () => import('@/views/terms-conditions/index.vue'),
        meta: { title: '嗨行旅游条款与条件', isHideHeadFooter: true },
      },
      {
        path: 'privacy-policy',
        name: 'PrivacyPolicy',
        component: () => import('@/views/privacy-policy/index.vue'),
        meta: { title: '嗨行旅游隐私政策', isHideHeadFooter: true },
      },
      {
        path: 'refund-policy',
        name: 'RefundPolicy',
        component: () => import('@/views/refund-policy/index.vue'),
        meta: { title: '退款政策', isHideHeadFooter: true },
      },
      {
        path: 'error-page',
        name: 'ErrorPage',
        component: () => import('@/views/error-page/index.vue'),
        meta: { title: '404' },
      },
    ],
  })

  // 重定向根路径到默认语言
  routes.push({
    path: '/',
    redirect: () => {
      const browserLang = navigator.language === 'zh-CN' ? 'zh-CN' : 'en-US'
      const savedLang = localStorage.getItem('locale')
      const lang = SUPPORT_LOCALES.includes(savedLang as any) ? savedLang : browserLang
      return `/${lang}`
    },
  })

  // 可选：处理无效语言路径
  routes.push({
    path: `/:pathMatch(.*)*`,
    name: 'NotFound',
    redirect: () => {
      return {
        path: `/`,
      }
    },
  })

  return routes
}

const router = createRouter({
  history: createWebHashHistory(),
  routes: generateRoutes(),
})

router.onError((error, to, from) => {
  // vue-router 在跳路由加载对应页面js文件失败时，错误信息是 Loading .. failed
  const pattern = /(Loading .*)|(TypeError: Failed)/g
  if (pattern.test(error)) {
    window.location.reload()
  }
})

// 全局前置守卫
router.beforeEach((to) => {
  const localeInPath = to.path.split('/')[1]
  if (SUPPORT_LOCALES.includes(localeInPath as any)) {
    const locale = i18n.global.locale as unknown as Ref<SupportedLocale>
    if (locale.value !== localeInPath) {
      locale.value = localeInPath as SupportedLocale
      localStorage.setItem('locale', localeInPath)
    }
  }
})
// router.beforeEach((to, from, next) => {
//   //判断是否需要鉴权
//   if (to.meta.isAuth) {
//     // 验证用户权限
//     if (localStorage.getItem('token')) {
//       next() // 放行
//     } else {
//       alert('对不起，你没有权限访问该页面')
//       next('/login') // 重定向到登录页面
//     }
//   } else {
//     next() // 不需要鉴权，直接放行
//   }
// })
export default router
