export const getCookies = cname => {
  let name = cname + '='
  let decodedCookie = decodeURIComponent(document.cookie)
  let ca = decodedCookie.split(';')
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i]
    while (c.charAt(0) == ' ') {
      c = c.substring(1)
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length)
    }
  }
  return ''
}

export const clearCookiesTokens = () => {
  var data = new Date('2020-05-12T23:50:21.817Z')
  let expires = ' expires=' + data.toGMTString()
  document.cookie = `token =; Path=/; Max-Age=-365*24*60*60;`
  document.cookie = `refreshToken =; Path=/; Max-Age=-365*24*60*60;`
  document.cookie = `apiUrlCore =; Path=/;${expires}; Max-Age=-365*24*60*60;`
  document.cookie = `apiUrlRealtime =; Path=/;${expires}; Max-Age=-365*24*60*60;`
  document.cookie = `apirUrlReport =; Path=/;${expires};Max-Age=-365*24*60*60;`
  document.cookie = `apiUrlMonitoring =; Path=/;${expires};Max-Age=-365*24*60*60;`
  document.cookie = `apiUrlFuel =; Path=/;${expires};Max-Age=-365*24*60*60;`
  sessionStorage.removeItem('persist:dav')
}

export const setCookies = response => {
  var date = new Date()
  date.setTime(date.getTime() + 360 * 24 * 60 * 60 * 1000)
  let expires = ' expires=' + date.toGMTString()
  document.cookie = `token = ${response.token}; ${expires}; Path=/`
  document.cookie = `refreshToken = ${response.refreshToken}; ${expires}; Path=/`
}

export const configureCookiesClient = id => {
  let client = []
  if (API_URL_MULTCONFIG) {
    client = JSON.parse(API_URL_MULTCONFIG)
  } else {
    client = [
      {
        api_url: API_URL,
        socket_url: SOCKET_URL,
        api_url_report: API_URL_REPORT,
        api_url_monitoring: API_URL_MONITOR,
        api_url_report_server: API_URL_REPORT_SERVER,
        path_report_server: PATH_REPORT_SERVER,
        api_url_fuel: API_URL_FUEL,
        api_url_tcs: API_URL_TCS,
        api_url_easyremote: API_URL_EASYREMOTE,
        api_url_easyremote_server: API_URL_EASYREMOTE_SERVER,
        gmt: GMT,
      },
    ]
  }

  var date = new Date()
  date.setTime(date.getTime() + 360 * 24 * 60 * 60 * 1000)
  let expires = ' expires=' + date.toGMTString()
  document.cookie = `client = ${id}; ${expires}; Path=/`
  document.cookie = `apiUrlCore = ${client[id].api_url}; ${expires}; Path=/`
  document.cookie = `apiUrlRealtime = ${client[id].socket_url}; ${expires}; Path=/`
  document.cookie = `apirUrlReport  = ${client[id].api_url_report}; ${expires}; Path=/`
  document.cookie = `apiUrlMonitoring  = ${client[id].api_url_monitoring}; ${expires}; Path=/`
  document.cookie = `apiUrlReportServer  = ${client[id].api_url_report_server}; ${expires}; Path=/`
  document.cookie = `apiUrlEasyRemote  = ${client[id].api_url_easyremote}; ${expires}; Path=/`
  document.cookie = `apiUrlEasyRemoteServer  = ${client[id].api_url_easyremote_server}; ${expires}; Path=/`
  document.cookie = `pathReportServer  = ${client[id].path_report_server}; ${expires}; Path=/`
  document.cookie = `apiUrlFuel  = ${client[id].api_url_fuel}; ${expires}; Path=/`
  document.cookie = `apiUrlTCS  = ${client[id].api_url_tcs}; ${expires}; Path=/`
  document.cookie = `GMT  = ${client[id].gmt}; ${expires}; Path=/`
}
