import request from '@/utils/request'
import { setCookies } from '@/utils/cookies'

export async function query() {
  return request('/api/users')
}
export async function queryCurrent() {
  return request('sessions/currentUser')
}
export async function queryNotices() {
  return request('/api/notices')
}
export async function auth(params) {
  return request('login', {
    method: 'POST',
    data: params,
  })
}
export async function refreshToken(params) {
  return request('refreshToken', {
    method: 'POST',
    data: params,
  }).then(response => {
    if (response?.token && response?.refreshToken) setCookies(response)
  })
}

export async function unauth(params) {
  return request('revokeToken', {
    method: 'POST',
    data: params,
  })
}
