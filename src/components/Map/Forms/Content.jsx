import React, { useState, useEffect, useContext } from 'react'

import ContentForm from '@/components/Forms/ContentForm'
import { MapContext } from '@/components/Map/Context'

import { formatMessage } from 'umi'
import { notification } from 'antd'

import {
  codeGeneratorForGeomFeatures,
  createGeomFeature,
} from '../services/api'

export default function Content(props) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars

  const { close } = props

  const [record] = useState({})
  const [geomCode, setGeomCode] = useState('')
  const [updateCode, setUpdateCode] = useState('')

  useEffect(() => {
    codeGeneratorForGeomFeatures().then(id => {
      setGeomCode(id)
      setUpdateCode(id)
      setOnFinish(false)
      //console.log('geomCode', geomCode);
    })
  }, [updateCode])

  const {
    polygonName,
    setPolygonType,
    selectedFeature,
    color,
    resetPolygon,
    setSelectedFeature,
    onFinish,
    setOnFinish,
    group,
    setJson,
  } = useContext(MapContext)

  const onTypeChange = key => {
    setPolygonType(key)
  }

  const openNotificationWithIcon = (
    Brand,
    returnMessage,
    returnDescription
  ) => {
    notification[Brand]({
      message: returnMessage,
      description: returnDescription,
    })
  }

  const componentToHex = c => {
    const hex = c.toString(16)
    return hex.length === 1 ? `0${hex}` : hex
  }

  const rgbToHex = (r, g, b) =>
    `#${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`

  const handleSave = localForm => {
    localForm.validateFields().then(values => {
      const params = {
        description: values.description,
        active: values.active,
        color: rgbToHex(color.r, color.g, color.b),
        GeomSymbolizerID: 25,
        typeSymbolizerID: 'POLYGON',
        feature: selectedFeature,
        refCode: geomCode,
        group: polygonName,
      }

      group && group.includes('virtualFence')
        ? selectedFeature
          ? !selectedFeature.properties.GeomFeaturesID
            ? createGeomFeature(params).then(response => {
                if (response.message === 'geomfeatures.add.success') {
                  openNotificationWithIcon(
                    'success',
                    formatMessage({ id: 'geomfeatures.add.success' })
                  )
                  localForm.resetFields()
                  setUpdateCode('')
                  setOnFinish(true)
                  setJson(true)
                }
              })
            : openNotificationWithIcon(
                'warning',
                formatMessage({ id: 'destiny.add.error.withoutPolygon' })
              )
          : openNotificationWithIcon(
              'warning',
              formatMessage({ id: 'destiny.add.error.withoutPolygon' })
            )
        : openNotificationWithIcon(
            'warning',
            formatMessage({
              id: 'É necessário selecionar o layer Cercas Virtuais',
            })
          )
    })
  }

  return (
    <ContentForm
      record={record}
      close={close}
      geomCode={geomCode}
      handleSave={handleSave}
    />
  )
}
