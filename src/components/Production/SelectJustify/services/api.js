import request from '@/utils/request'

export async function fetchJustify() {
  return request('controlHour-justify', {
    method: 'GET',
  })
}
