import _ from 'lodash'
import packageJson from '@/../package.json'
/* eslint-disable no-underscore-dangle */
/* eslint no-useless-escape:0 import/prefer-default-export:0 */
const reg = /(((^https?:(?:\/\/)?)(?:[-;:&=\+\$,\w]+@)?[A-Za-z0-9.-]+(?::\d+)?|(?:www.|[-;:&=\+\$,\w]+@)[A-Za-z0-9.-]+)((?:\/[\+~%\/.\w-_]*)?\??(?:[-\+=&;%@.\w_]*)#?(?:[\w]*))?)$/

const isUrl = path => reg.test(path)

const isAntDesignPro = () => {
  if (ANT_DESIGN_PRO_ONLY_DO_NOT_USE_IN_YOUR_PRODUCTION === 'site') {
    return true
  }

  return window.location.hostname === 'preview.pro.ant.design'
} // 给官方演示站点用，用于关闭真实开发环境不需要使用的特性

const isAntDesignProOrDev = () => {
  const { NODE_ENV } = process.env

  if (NODE_ENV === 'development') {
    return true
  }

  return isAntDesignPro()
}

const app = {}
export function registerModel(model) {
  if (
    !_.get(app, '_models', []).filter(
      _model => _model.namespace === model.namespace
    ).length
  )
    app && app.model && app.model(model)
  return model
}

const appVersion = packageJson.version

const delay = delayInms => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(2)
    }, delayInms)
  })
}

const parameter2Bool = (value, defaultValue = false) => {
  if (typeof value !== 'string') return defaultValue
  return ['S', 'SIM'].includes(value.toUpperCase())
}

function isLatitude(lat) {
  return lat && isFinite(lat) && Math.abs(lat) <= 90
}

function isLongitude(lng) {
  return lng && isFinite(lng) && Math.abs(lng) <= 180
}

export {
  isAntDesignProOrDev,
  isAntDesignPro,
  isUrl,
  appVersion,
  delay,
  parameter2Bool,
  isLatitude,
  isLongitude,
}
