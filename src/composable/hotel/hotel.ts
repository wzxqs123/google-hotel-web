/*
 * @Author: Czy 1162306744@qq.com
 * @Date: 2025-11-28 15:34:40
 * @LastEditors: Czy 1162306744@qq.com
 * @LastEditTime: 2025-12-04 18:58:01
 * @FilePath: /google-hotel-web/src/composable/hotel/hotel.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import useFetch from '@/fetch/use-fetch'
import { Result } from '@/types/fetch'
import { PageResult } from '@/types/page'
import { HotelSuggestQuery,OrderVO, HotelSearchRes, HotelDetailRes,OrderPageReqDTO, HotelRegionVO, HotelDetailQuery, HotelRateQuery, HotelRateRes, CreateOrderQuery, OrderDetailRes } from './hotel.d'
import { SERVICE_TOOLS_GATEWAY } from '../constant'
enum StatusList {
    Canceled = "CANCELED",
    Checking = "CHECKING",
    Completed = "COMPLETED",
    Confirming = "CONFIRMING",
    Paying = "PAYING",
}
const fetch = useFetch()
export const useHotel = () => {
  // 查询酒店详情
  const getHotelDetail = (params: HotelDetailQuery) => {
    return fetch.post<Result<HotelDetailRes>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/hotel/detail`, params)
  }

  // 分页查询目的地列表
  const getRegionsData = (params: { name: string }) => {
    return fetch.post<PageResult<HotelRegionVO>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/regions/page`, params)
  }

  // 分页查询酒店列表
  const getHotelSearch = (params: HotelSuggestQuery) => {
    return fetch.post<Result<HotelSearchRes>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/hotel/page`, params)
  }

  // 查询酒店价格套餐信息
  const getHotelRate = (params: HotelRateQuery) => {
    return fetch.post<Result<HotelRateRes[]>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/hotel/rate`, params)
  }

  // 预定下单
  const createOrder = (params: Partial<CreateOrderQuery>) => {
    return fetch.post<Result<string>>(`/app/${SERVICE_TOOLS_GATEWAY}/command/order/create`, params)
  }

  // 订单详情
  const getOrderDetail = (orderId: string) => {
    return fetch.get<Result<OrderDetailRes>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/order/detail/${orderId}`)
  }

  // 取消订单
  const cancelOrder = (params: { orderId: string }) => {
    return fetch.post<Result<boolean>>(`/app/${SERVICE_TOOLS_GATEWAY}/command/order/cancel`, params)
  }

  // 单据下载 - 发送邮件
  const saveDocument = (params: { orderId: string }) => {
    return fetch.post<Result<boolean>>(`/app/${SERVICE_TOOLS_GATEWAY}/command/order/send-email`, params)
  }



    // 发送邮件验证码
  const sendCaptcha = (params: {email:string}) => {
    return fetch.post<Result<boolean>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/mail/captcha/send`, params)
  }


//查询订单列表 - 根据访客id
const visitorIdOrderList = (params: { statusList?: string[];

    visitorId?: string;pageNum?: number;
    pageSize?: number;}) => {
    return fetch.post<PageResult<OrderVO>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/visitor/order/page`, params)
  }

  //查询订单列表 - 根据邮箱查询

const emailOrderList = (params: OrderPageReqDTO) => {
    return fetch.post<PageResult<OrderVO>>(`/app/${SERVICE_TOOLS_GATEWAY}/query/order/list`, params)
  }


  return {
    getHotelDetail,
    getRegionsData,
    getHotelSearch,
    getHotelRate,
    createOrder,
    getOrderDetail,
    cancelOrder,
    saveDocument,sendCaptcha,emailOrderList,visitorIdOrderList
  }
}
