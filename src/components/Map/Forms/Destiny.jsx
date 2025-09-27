import React, { useState, useEffect, useRef, useContext } from 'react'
import { formatMessage } from 'umi'
import { notification } from 'antd'

import { MapContext } from '@/components/Map/Context'

import DestinyForm from '@/components/Forms/DestinyForm'
import {
  codeGeneratorForDestiny,
  createDestiny,
  createGeomFeature,
} from '../services/api'

import _ from 'lodash'

export default function Destiny(props) {
  const { close } = props
  const editorRef = useRef(null)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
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

  const [destinyCode, setDestinyCode] = useState('')
  const [record] = useState({})
  const [updateCode, setUpdateCode] = useState('')

  const [GeomFeatureID, setGeomFeatureID] = useState(0)

  useEffect(() => {
    codeGeneratorForDestiny().then(id => {
      setDestinyCode(id)
      setUpdateCode(id)
      setOnFinish(false)
    })
  }, [updateCode])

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
        refCode: values.code,
        group: polygonName,
        frenteLocalGroup: 1,
      }
      group && group.includes('destiny')
        ? selectedFeature
          ? !selectedFeature.properties.GeomFeaturesID
            ? createGeomFeature(params).then(response => {
                if (response.status != 409) {
                  createDestiny({ ...values, ...response }).then(response => {
                    if (response.message === 'destiny.add.success') {
                      openNotificationWithIcon(
                        'success',
                        formatMessage({ id: 'destiny.add.success' })
                      )
                      localForm.resetFields()
                      setUpdateCode('')
                      setOnFinish(true)
                      setJson(true)
                    }
                  })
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
            formatMessage({ id: 'É necessário selecionar o layer Destino' })
          )
    })
  }
  return (
    <DestinyForm
      handleSave={handleSave}
      record={record}
      destinyCode={destinyCode}
      onTypeChange={onTypeChange}
      close={close}
    />
  )
}
