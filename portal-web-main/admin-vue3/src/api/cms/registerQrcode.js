import request from '@/utils/request'

export function listRegisterQrcode(query) {
  return request({
    url: '/cms/register-qrcode',
    method: 'get',
    params: query
  })
}

export function getRegisterQrcode(id) {
  return request({
    url: '/cms/register-qrcode/' + id,
    method: 'get'
  })
}

export function addRegisterQrcode(data) {
  return request({
    url: '/cms/register-qrcode',
    method: 'post',
    data: data
  })
}

export function updateRegisterQrcode(data) {
  return request({
    url: '/cms/register-qrcode',
    method: 'put',
    data: data
  })
}

export function delRegisterQrcode(ids) {
  return request({
    url: '/cms/register-qrcode/' + ids,
    method: 'delete'
  })
}
