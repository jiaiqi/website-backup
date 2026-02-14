import request from '@/utils/request'

export function listVolunteerStatistics(query) {
  return request({
    url: '/cms/volunteer-statistics',
    method: 'get',
    params: query
  })
}

export function getVolunteerStatistics(id) {
  return request({
    url: '/cms/volunteer-statistics/' + id,
    method: 'get'
  })
}

export function addVolunteerStatistics(data) {
  return request({
    url: '/cms/volunteer-statistics',
    method: 'post',
    data: data
  })
}

export function updateVolunteerStatistics(data) {
  return request({
    url: '/cms/volunteer-statistics',
    method: 'put',
    data: data
  })
}

export function delVolunteerStatistics(ids) {
  return request({
    url: '/cms/volunteer-statistics/' + ids,
    method: 'delete'
  })
}
