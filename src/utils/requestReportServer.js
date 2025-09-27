/* eslint-disable no-underscore-dangle */
/* eslint-disable no-case-declarations */
/* eslint-disable no-undef */
/* eslint-disable func-names */
import { notification } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getCookies } from '@/utils/cookies'
import axios from 'axios'

const requestReportServer = async function({
  path,
  params,
  data,
  exportation = false,
  onlyGetURL = false,
}) {
  const baseURL = getCookies('apiUrlReportServer')
  const basePath = getCookies('pathReportServer')
  const token = getCookies('token')
  if (!baseURL || !token || !basePath) {
    notification.warning({
      message: formatMessage({ id: 'unavailable.service.report.server' }),
    })
    return null
  }
  const fullPath = '/' + basePath + path
  try {
    if (!reportServerIsOnline(baseURL, token, fullPath)) {
      notification.warning({
        message: formatMessage({ id: 'unavailable.service.report.server' }),
      })
      return null
    }

    if (exportation) {
      return `${baseURL}ReportServer?${fullPath}&${new URLSearchParams(
        params
      ).toString()}&${new URLSearchParams(data).toString()}`
    }

    const fullUrl = `${baseURL}ReportServer/Pages/ReportViewer.aspx?${fullPath}&${new URLSearchParams(
      params
    )}&${new URLSearchParams(data).toString()}`

    if (onlyGetURL) {
      return fullUrl
    }

    const options = {
      method: 'POST',
      url: `${baseURL}ReportServer?${fullPath}&${new URLSearchParams(params)}`,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: 'Bearer ' + token,
      },
      data: new URLSearchParams(data).toString(),
      timeout: 3600000,
    }

    return await axios
      .request(options)
      .then(resp => {
        if (resp.status === 200) {
          const contentType = resp.headers['content-type']
          const data = resp.data
          if (contentType.includes('multipart/related')) {
            const htmlContent = data.split('base64')[1]
            const htmlContentClean = htmlContent.split('------')[0]
            const arrayBuffer = base64ToArrayBuffer(htmlContentClean)
            const decodedHtml = new TextDecoder('utf-8').decode(arrayBuffer)
            const pagination = findPagination(decodedHtml)
            const blob = new Blob([decodedHtml], { type: 'text/html' })
            const urlBlob = URL.createObjectURL(blob)
            return { url: urlBlob, ...pagination }
          }
        }
        notification.warning({
          message: formatMessage({ id: 'unavailable.service.report.server' }),
        })
        return null
      })
      .catch(err => {
        console.log(err)
        notification.warning({
          message: formatMessage({ id: 'unavailable.service.report.server' }),
        })
        return null
      })
  } catch (error) {
    console.log(error)
    notification.warning({
      message: formatMessage({ id: 'unavailable.service.report.server' }),
    })
    return null
  }
}

export default requestReportServer

export async function reportServerIsOnline(baseURL, token, path) {
  const request = axios.create({
    baseURL,
    timeout: 60000,
    headers: { Authorization: 'Bearer ' + token },
  })

  return await request
    .post(`ReportServer/Pages/ReportViewer.aspx?${path}`)
    .then(resp => {
      if (resp.status === 200) {
        return true
      }
      console.log(resp)
      return false
    })
    .catch(err => {
      console.log(err)
      return false
    })
}

function findPagination(pageData) {
  const pageInfo = {
    'en-US': /Page \d+ of \d+/,
    'zh-CN': /第 \d+ 页，共 \d+/,
    'es-ES': /P&#225;gina \d+ en \d+/,
    'pt-BR': /P&#225;gina \d+ de \d+/,
  }

  const language = getLocale()
  const pageInfoFound = pageData.match(pageInfo[language])

  if (pageInfoFound) {
    const page = pageInfoFound[0].split(' ')[1]
    const totalPages = pageInfoFound[0].split(' ')[3]
    return { page: Number(page), totalPages: Number(totalPages) }
  } else {
    return { page: 1, totalPages: 1 }
  }
}

function base64ToArrayBuffer(base64) {
  const binaryString = atob(base64)
  const len = binaryString.length
  const bytes = new Uint8Array(len)

  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i)
  }

  return bytes.buffer
}
