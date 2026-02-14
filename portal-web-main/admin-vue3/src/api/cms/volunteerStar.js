import request from '@/utils/request'

export function listVolunteerStar(query) {
  return request({
    url: '/cms/volunteer-star',
    method: 'get',
    params: query
  })
}

export function getVolunteerStar(id) {
  return request({
    url: '/cms/volunteer-star/' + id,
    method: 'get'
  })
}

export function addVolunteerStar(data) {
  return request({
    url: '/cms/volunteer-star',
    method: 'post',
    data: data
  })
}

export function updateVolunteerStar(data) {
  return request({
    url: '/cms/volunteer-star',
    method: 'put',
    data: data
  })
}

export function delVolunteerStar(ids) {
  return request({
    url: '/cms/volunteer-star/' + ids,
    method: 'delete'
  })
}
