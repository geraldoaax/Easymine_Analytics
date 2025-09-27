import { getCookies } from '@/utils/cookies'
import axios from 'axios'


export const getAxios = async function (url) {
  let headers = {
    'Content-Type': 'application/json',
  }

  const baseUrl = getCookies('apiUrlEasyRemote')

  if (!baseUrl) {
    console.error('API URL EasyRemote not found in cookies')
    return Promise.reject(new Error('API URL EasyRemote not found'))
  }

  return axios.get(baseUrl + url, { headers })
}

export const deleteAxios = async function (url) {
  let headers = {
    'Content-Type': 'application/json',
  }

  const baseUrl = getCookies('apiUrlEasyRemote')

  if (!baseUrl) {
    console.error('API URL EasyRemote not found in cookies')
    return Promise.reject(new Error('API URL EasyRemote not found'))
  }

  return axios.delete(baseUrl + url, { headers })
}

export const postAxios = function (url, body) {
  const token = getCookies('token')

  let headers = {
    'Content-Type': 'application/json',

    scope: '*',

    grant_type: '',

    'X-Requested-With': 'XMLHttpRequest',

    Accept: 'application/json',
  }

  if (token) headers.Authorization = `Bearer ${token}`
  else headers.Authorization = 'Bearer 123'

  const baseUrl = getCookies('apiUrlEasyRemote')

  if (!baseUrl) {
    console.error('API URL EasyRemote not found in cookies')
    return Promise.reject(new Error('API URL EasyRemote not found'))
  }

  return new Promise((resolve, reject) => {
    axios
      .post(baseUrl + url, JSON.stringify(body), { headers })
      .then(response => {
        resolve(response.data)
      })
      .catch(error => {
        reject(error)
      })
  })
}




export default {
  getAxios,
  postAxios,
  deleteAxios,
}
