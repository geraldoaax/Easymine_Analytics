import darkTheme from '@ant-design/dark-theme'
import { defineConfig, utils } from 'umi'

import defaultSettings from './defaultSettings'
import webpackPlugin from './plugin.config'
import routes from './router.config'

const { winPath } = utils
const { pwa, primaryColor } = defaultSettings

const {
  ANT_DESIGN_PRO_ONLY_DO_NOT_USE_IN_YOUR_PRODUCTION,
  BASE_URL,
  API_URL,
  SOCKET_URL,
  API_URL_REPORT,
  API_URL_REPORT_SERVER,
  API_URL_EASYREMOTE,
  API_URL_EASYREMOTE_SERVER,
  PATH_REPORT_SERVER,
  API_UPLOAD,
  API_URL_MULTCONFIG,
  API_URL_MONITOR,
  API_URL_FUEL,
  API_URL_TCS,
  GMT,
  CLIENT_ID,
  AUTHORITY,
  REDIRECT_URI,
  CYPRESS_LOGIN,
  DEV_TOOLS,
} = process.env

!BASE_URL &&
  console.log(
    '\x1b[9mBASE_URL não é válida, verifique se existe um .ENV válido\x1b[0m'
  )

const { REACT_APP_URL } = process.env

export default defineConfig({
  devtool: 'source-map',
  antd: {},
  dva: {
    immer: true,
    hmr: true,
  },
  locale: {
    default: 'pt-BR',
    baseNavigator: true,
    antd: true,
  },
  mfsu: {},
  dynamicImport: false, // { loading: '@/components/PageLoading/index', },
  //pwa,
  routes,
  theme: { ...darkTheme, '@table-body-sort-bg': '#23232e' },
  define: {
    ANT_DESIGN_PRO_ONLY_DO_NOT_USE_IN_YOUR_PRODUCTION:
      ANT_DESIGN_PRO_ONLY_DO_NOT_USE_IN_YOUR_PRODUCTION || '', // preview.pro.ant.design only do not use in your production ; preview.pro.ant.design 专用环境坘針，请丝覝在你的项目中使用它。
    BASE_URL,
    API_URL,
    API_URL_FUEL,
    API_URL_TCS,
    SOCKET_URL,
    API_URL_REPORT,
    API_URL_REPORT_SERVER,
    API_URL_EASYREMOTE,
    API_URL_EASYREMOTE_SERVER,
    PATH_REPORT_SERVER,
    API_UPLOAD,
    API_URL_MULTCONFIG,
    API_URL_MONITOR,
    GMT,
    CLIENT_ID,
    AUTHORITY,
    REDIRECT_URI,
    CYPRESS_LOGIN,
    DEV_TOOLS: DEV_TOOLS || false,
  },
  ignoreMomentLocale: true,
  lessLoader: {
    javascriptEnabled: true,
  },
  cssLoader: {
    modules: {
      getLocalIdent: (context, _, localName) => {
        if (
          context.resourcePath.includes('node_modules') ||
          context.resourcePath.includes('ant.design.pro.less') ||
          context.resourcePath.includes('global.less')
        ) {
          return localName
        }
        const match = context.resourcePath.match(/src(.*)/)
        if (match && match[1]) {
          const antdProPath = match[1].replace('.less', '')
          const arr = winPath(antdProPath)
            .split('/')
            .map(a => a.replace(/([A-Z])/g, '-$1'))
            .map(a => a.toLowerCase())
          return `antd-pro${arr.join('-')}-${localName}`.replace(/--/g, '-')
        }
        return localName
      },
    },
  },
  manifest: {
    basePath: '/',
  },
  scripts: [
    `${BASE_URL}/scripts/react.production.min.js`,
    `${BASE_URL}/scripts/react-dom.production.min.js`,
    `${BASE_URL}/scripts/charts.min.js`,

    `${BASE_URL}/scripts/charts_g6.min.js`,
    `${BASE_URL}/scripts/plots.min.js`,
    `${BASE_URL}/scripts/maps.min.js`,
  ],
  externals: {
    react: 'React',
    'react-dom': 'ReactDOM',
    '@ant-design/charts': 'charts',
    '@ant-design/plots': 'Plots',
    '@ant-design/maps': 'Maps',
  },
  chainWebpack: webpackPlugin,
})
