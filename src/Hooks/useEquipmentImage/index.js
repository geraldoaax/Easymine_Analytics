import { isNaNumber } from '@/utils/mathUtils'
import { useSelector } from 'dva'
import { useEffect, useState } from 'react'

const DEFAULT_IMAGE_URL_OFFLINE = 'equipment-CM-disabled.png'
const DEFAULT_IMAGE_URL_ONLINE = 'equipment-CM-enabled.png'
const DEFAULT_PREFIX_URL = '/images/Map/'

export const useEquipmentImage = ({ EquipamentoID, Cheio, Online }) => {
  const { data } = useSelector(state => state.image)

  const [urlImg, setUrlImg] = useState(
    `${DEFAULT_PREFIX_URL}${DEFAULT_IMAGE_URL_OFFLINE}`
  )

  const getUrl = () => {
    if (isNaNumber(EquipamentoID))
      return `${DEFAULT_PREFIX_URL}${DEFAULT_IMAGE_URL_OFFLINE}`
    if (!_.isArray(data) || data.length === 0)
      return `${DEFAULT_PREFIX_URL}${DEFAULT_IMAGE_URL_OFFLINE}`

    const isFull = Cheio ? 'FULL' : 'EMPTY'
    const isOnline = Online ? 'ONLINE' : 'OFFLINE'

    const result = data.filter(
      item =>
        item.RefID == EquipamentoID && item.Tipo == `MAP-${isFull}-${isOnline}`
    )

    const url = _.get(
      result,
      '[0].UrlImg',
      Online ? DEFAULT_IMAGE_URL_ONLINE : DEFAULT_IMAGE_URL_OFFLINE
    )

    return `${DEFAULT_PREFIX_URL}${url}`
  }

  useEffect(() => {
    const newUrl = getUrl()
    if (newUrl !== urlImg) {
      setUrlImg(newUrl)
    }
  }, [EquipamentoID, Cheio, Online, data])

  return urlImg
}
