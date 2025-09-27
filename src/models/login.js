import { parse, stringify } from 'qs'
import { history } from 'umi'
import { auth, unauth } from '@/services/user'
import { clearCookiesTokens, setCookies } from '@/utils/cookies'

export function getPageQuery() {
  return parse(window.location.href.split('?')[1])
}
const Model = {
  namespace: 'login',
  state: {
    status: undefined,
  },
  effects: {
    *login({ payload }, { call, put }) {
      let response
      try {
        response = yield call(auth, payload)
        if (response?.token) {
          setCookies(response)
        } else {
          return
        }
      } catch (e) {
        return
      }

      const loginData = {
        token: response.token,
        status: response.token ? true : 'error',
      }

      yield put({
        type: 'changeLoginStatus',
        payload: loginData,
      })

      // Login successfully
      if (loginData.status === true) {
        const urlParams = new URL(window.location.href)
        const params = getPageQuery()
        let { redirect } = params
        if (redirect) {
          const redirectUrlParams = new URL(redirect)
          if (redirectUrlParams.origin === urlParams.origin) {
            redirect = redirect.substr(urlParams.origin.length)
            if (redirect.match(/^\/.*#/)) {
              redirect = redirect.substr(redirect.indexOf('#') + 1)
            }
          } else {
            redirect = null
          }
        }
        window.location.reload()
        history.replace(redirect || '/')
      }
    },
    *logout({ payload }, { put, call }) {
      if (payload) yield call(unauth, payload)

      const { redirect } = getPageQuery() // redirect

      clearCookiesTokens()

      if (window.location.pathname !== '/user/login' && !redirect) {
        history.replace({
          pathname: '/user/login',
          search: stringify({
            redirect: window.location.href,
          }),
        })
      }
    },
  },
  reducers: {
    changeLoginStatus(state, { payload }) {
      return { ...state, status: payload.status, type: payload.type }
    },
  },
}
export default Model
