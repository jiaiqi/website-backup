export const useVolunteer = () => {
  const api = useApi()

  // 获取志愿者统计数据
  const getStatistics = async () => {
    const res = await api.get<any>('/cms/volunteer-statistics/portal/list')
    return res.data || []
  }

  // 获取志愿者之星
  const getStars = async () => {
    const res = await api.get<any>('/cms/volunteer-star/portal/list')
    return res.data || []
  }

  // 获取注册二维码
  const getRegisterQrcode = async () => {
    const res = await api.get<any>('/cms/register-qrcode/portal/active')
    return res.data
  }

  return {
    getStatistics,
    getStars,
    getRegisterQrcode,
  }
}
