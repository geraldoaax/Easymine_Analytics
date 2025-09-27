/* eslint-disable no-underscore-dangle */
/* eslint-disable no-case-declarations */
/* eslint-disable no-redeclare */
/* eslint-disable prefer-const */
/* eslint-disable func-names */
/* eslint-disable no-undef */
/**
 * request 网络请求工具
 * 更详细的 api 文档: https://github.com/umijs/umi-request
 */
import { extend } from 'umi-request'
import { Typography, Row, Col, notification, List } from 'antd'
import { formatMessage } from 'umi'
import { history } from 'umi'
import axios from 'axios'
import { getCookies, clearCookiesTokens } from '@/utils/cookies'
import { Collapse } from 'antd'
import _ from 'lodash'

const { Panel } = Collapse
const { Text, Link } = Typography

const openNotificationWithIcon = (type, returnMenssage, returnDescription) => {
  notification[type]({
    message: returnMenssage,
    description: returnDescription,
  })
}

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
  409: 'This item already exists. ',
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
    const dataResult = await response.clone().json()

    if (response && response.status) {
      const errorText = codeMessage[response.status] || response.statusText
      const { status, url } = response

      console.log('errorHandler', dataResult, response, errorText, status, url)

      switch (status) {
        // Success status codes doens't enter here

        /* case 200:
          notification.success({
            message: formatMessage({ id: 'app.settings.notification.success' }),
            description: response.message,
          });
          break;
        */

        case 400:
          const field = _.get(dataResult, '[0].field', null)
          if (field) {
            notification.warning({
              // message: formatMessage({ id: `validator.${field}.unique` }),
              message: '',
              description: formatMessage({ id: `validator.${field}.unique` }),
            })
            break
          }

          notification.warning({
            message: `${status}`,
            description: formatMessage({ id: `${dataResult?.message}` }),
          })
          break
        case 401:
          notification.warning({
            description: formatMessage({
              id: 'utils.request.codeMessage.404',
            }),
            message: `${status}`,
          })
          clearCookiesTokens()
          history.replace('/user/login' || '/')
          // eslint-disable-next-line no-underscore-dangle
          break
        case 404:
          notification.warning({
            message: `${status}`,
            description: formatMessage({ id: `${dataResult.message}` }),
          })

          break
        case 405:
          // eslint-disable-next-line no-underscore-dangle
          window.g_app._store.dispatch({
            type: 'login/logout',
          })
          break
        case 409:
          notification.warning({
            message: `${status}`,
            description: formatMessage({ id: `${dataResult.message}` }),
            duration: 20,
          })
          break

        default:
          const route = url.split('/')[3].split('?')[0]

          console.log('route', route)
          const urlParams = new URLSearchParams(url.split('?')[1])
          const entries = urlParams.entries()
          let params = []
          for (const entry of entries) {
            params.push({ name: entry[0], value: entry[1] })
          }

          console.log('params', params)
          notification.error({
            message: `Error ${status}:`,
            description: (
              <Col>
                <Row>
                  <Text strong type="warning">{`${
                    dataResult?.message
                      ? formatMessage({ id: `${dataResult.message}` })
                      : errorText
                  }`}</Text>
                </Row>
                {DEV_TOOLS && (
                  <Row>
                    <Text style={{ marginRight: 5 }} strong>{`Route:`}</Text>
                    <Text type="danger">{`${route}`}</Text>
                  </Row>
                )}
                {DEV_TOOLS && (
                  <Row>
                    <Collapse defaultActiveKey={[]} style={{ width: '100%' }}>
                      <Panel header="Params" key="1">
                        <List
                          bordered
                          dataSource={params}
                          renderItem={param => (
                            <List.Item>
                              <Text
                                style={{ marginRight: 5 }}
                                strong
                              >{`${param.name}:`}</Text>
                              <Text type="warning">{`${param.value}`}</Text>
                            </List.Item>
                          )}
                        />
                      </Panel>
                    </Collapse>
                  </Row>
                )}
              </Col>
            ),
            duration: DEV_TOOLS ? 60 : 15,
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

    return response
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

const removeFirst = (arg1, char = '/') => {
  return arg1[0] === char ? arg1.slice(1) : arg1
}

const request = function(arg1, arg2) {
  const token = getCookies('token')
  let apiUrlCore = getCookies('apiUrlCore')
  let apiUrlRealtime = getCookies('apiUrlRealtime')

  let headers = {
    'Content-Type': 'application/json',
    scope: '*',
    grant_type: '',
    'X-Requested-With': 'XMLHttpRequest',
    Accept: 'application/json',
  }

  if (
    !apiUrlCore ||
    (!API_URL_MULTCONFIG && +getCookies('client') > 0) ||
    !apiUrlRealtime
  ) {
    clearCookiesTokens()
    history.replace('/user/login' || '/')
  }

  if (token) headers.Authorization = `Bearer ${token}`
  else headers.Authorization = 'Bearer 123'

  return extend({
    errorHandler,
    // credentials: 'include',
    prefix: apiUrlCore,
    headers,
  })(removeFirst(arg1), arg2)
}

export const getAxios = async function(url) {
  let headers = {
    'Content-Type': 'application/json',
  }

  return axios.get(url, { headers })
}

export const postAxios = function(url, body) {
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

  return new Promise((resolve, reject) => {
    axios

      .post(getCookies('apiUrlCore') + url, JSON.stringify(body), { headers })

      .then(response => {
        console.log('RESPONSE REQUEST', response)
        resolve(response.data)
      })

      .catch(error => {
        reject(error)
      })
  })
}

export const putAxios = function(url, body) {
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

  return new Promise((resolve, reject) => {
    axios

      .put(getCookies('apiUrlCore') + url, JSON.stringify(body), { headers })

      .then(response => {
        resolve(response.data)
      })

      .catch(error => {
        reject(error)
      })
  })
}

export default request
