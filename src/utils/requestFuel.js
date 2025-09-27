/* eslint-disable no-underscore-dangle */
/* eslint-disable no-case-declarations */
/* eslint-disable no-undef */
/* eslint-disable func-names */
import { extend } from 'umi-request'
import { notification } from 'antd'
import { formatMessage } from 'umi'
import { history } from 'umi'
import { getCookies, clearCookiesTokens } from '@/utils/cookies'

const codeMessage = {
  200: 'The server successfully returned the requested data. ',
  201: 'New or modified data was successful. ',
  202: 'A request has been queued in the background (asynchronous task). ',
  204: 'Successfully deleted data. ',
  400: 'The request sent has an error, and the server did not create or modify data. ',
  401: 'User does not have permission (token, username, password incorrect). ',
  403: 'The user is authorized, but access is forbidden. ',
  404: 'The request was made for a record that does not exist, and the server did nothing. ',
  406: 'The requested format is not available. ',
  410: 'The requested resource was permanently deleted and will no longer be available. ',
  422: 'When creating an object, a validation error occurred. ',
  500: 'A server error occurred. Please check the server. ',
  502: 'Gateway error. ',
  503: 'Service is unavailable, the server is temporarily overloaded or maintained. ',
  504: 'Gateway timed out. ',
}

// eslint-disable-next-line consistent-return
const errorHandler = async error => {
  try {
    const { response } = error
    const dataResult = await response.json()

    if (response && response.status) {
      const errorText = codeMessage[response.status] || response.statusText
      const { status, url } = response
      switch (status) {
        case 200:
          notification.success({
            message: formatMessage({ id: 'app.settings.notification.success' }),
            description: response.message,
          })
          break
        case 400:
          if (dataResult[0]) {
            const { field } = dataResult[0]
            notification.warning({
              message: formatMessage({ id: `validator.${field}.unique` }),
            })
            break
          } else if (dataResult['messageID']) {
            notification.warning({
              message: formatMessage({ id: dataResult['messageID'] }),
            })
          }
          break
        case 401:
          // @HACK
          // eslint-disable-next-line no-underscore-dangle
          notification.warning({
            message: `${status}`,
            description: formatMessage({ id: `${dataResult.messageID ?? dataResult.message}` }),
          })

          window.g_app._store.dispatch({
            type: 'login/logout',
          })
          break
        case 404:
          notification.warning({
            message: `${status}`,
            description: formatMessage({ id: `${dataResult.messageID ?? dataResult.message}` }),
          })
          break
        case 409:
          notification.warning({
            message: ``,
            description: formatMessage({ id: `${dataResult.messageID ?? dataResult.message}` })
            })
            break
          case 422:
          notification.warning({
            message: `${status}`,
            description: formatMessage({ id: 'materialTypesFuel.description.validation.unique' }),
          })
          return dataResult
          break
        case 405:
          // eslint-disable-next-line no-underscore-dangle
          window.g_app._store.dispatch({
            type: 'login/logout',
          })
          break

        default:
          notification.error({
            message: `Request error ${status}: ${url}`,
            description: errorText,
          })
          break
      }
    } else if (!response) {
      // eslint-disable-next-line no-underscore-dangle
      /* window.g_app._store.dispatch({
        type: './500',
      }); */

      notification.error({
        description:
          'Your network is abnormal and cannot connect to the server',
        message: 'network anomaly',
      })
    }

    return dataResult
  } catch (localError) {
    // eslint-disable-next-line no-underscore-dangle
    /* window.g_app._store.dispatch({
      type: './500',
    }); */

    notification.error({
      description: 'Your network is abnormal and cannot connect to the server',
      message: 'network anomaly',
    })
  }
}

const requestFuel = function (arg1, arg2) {
  const token = getCookies('token')
  let apiUrlFuel = getCookies('apiUrlFuel')
  const headers = {
    'Content-Type': 'application/json',
    scope: '*',
    grant_type: '',
    'X-Requested-With': 'XMLHttpRequest',
    Accept: 'application/json',
  }

  if (
    !apiUrlFuel ||
    (!API_URL_MULTCONFIG && +getCookies('client') > 0) ||
    !apiUrlFuel
  ) {
    clearCookiesTokens()
    history.replace('/user/login' || '/')
  }

  if (token) headers.Authorization = `Bearer ${token}`
  else headers.Authorization = 'Bearer 123'

  return extend({
    errorHandler,
    // credentials: 'include',
    prefix: apiUrlFuel,
    headers,
  })(arg1, arg2)
}

export default requestFuel