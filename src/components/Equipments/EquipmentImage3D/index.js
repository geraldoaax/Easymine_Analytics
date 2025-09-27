//#region import do react, antd, dva e umi
import React, { memo, useState, useEffect } from 'react'
import { useSelector } from 'dva'
import _ from 'lodash'
import { Image } from 'antd'
//#endregion

//#region component
function EquipmentImage3D({ equipmentID, TagPrefixo, width, height }) {
  const { data } = useSelector(state => state.image)

  const [urlImg, setUrlImg] = useState('/images/3d/equipment-CM-enabled-3d.png')
  //#region  const
  const ImageEquipment = () => {
    return <Image src={urlImg} width={width} height={height} preview={false} />
    // return <img alt={TagPrefixo} src={urlImg} width={width} height={height} />
  }
  //#endregion

  async function GetData() {
    if (equipmentID !== 0) {
      if (_.isArray(data)) {
        const result = data.filter(
          item => item.RefID == equipmentID && item.Tipo == '3D'
        )
        const url = _.get(result[0], 'UrlImg')
        setUrlImg(`/images/3d/${url || 'equipment-CM-enabled-3d.png'}`)
      }
    } else {
      setUrlImg(`/images/3d/equipment-${TagPrefixo}-enabled-3d.png`)
    }
  }

  //#region  effects

  useEffect(() => {
    GetData()
  }, [equipmentID])
  //#endregion

  return <ImageEquipment />
}
//#endregion

//#region export component
export default memo(EquipmentImage3D)
//#endregion
