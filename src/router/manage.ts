/**
 * 个人中心路由
 */

export const manageRouter = [
  // {
  //   path: 'base-info',
  //   name: 'BaseInfo',
  //   component: () => import('@/views/management/personal-center/base-info.vue'),
  //   meta: {
  //     title: '个人中心',
  //     icon: 'https://hx-mp-res.hitrips.cn/google-hotel-web/base-info-icon.png',
  //     iconSelect: 'https://hx-mp-res.hitrips.cn/google-hotel-web/base-info-select-icon.png',
  //   },
  // },
  {
    path: 'order-center',
    name: 'OrderCenter',
    component: () => import('@/views/management/order-center/index.vue'),
    meta: {
      title: '订单中心',
      titleKey: 'router.manage.orderCenter.title',
      icon: 'https://hx-mp-res.hitrips.cn/google-hotel-web/order-center-icon.png',
      iconSelect: 'https://hx-mp-res.hitrips.cn/google-hotel-web/order-center-select-icon.png',
    },
  },
]
