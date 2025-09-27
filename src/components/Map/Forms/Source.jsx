import React, { useState, useEffect, useContext } from 'react'
import { formatMessage } from 'umi'
import { notification } from 'antd'

import { MapContext } from '@/components/Map/Context'
import SourceForm from '@/components/Forms/SourceForm'
import {
  codeGeneratorForSource,
  createSource,
  createGeomFeature,
} from '../services/api'
import { IdcardFilled, WindowsFilled } from '@ant-design/icons'

export default function Source(props) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { close } = props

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

  const [sourceCode, setSourceCode] = useState('')
  //const [GeomFeatureID, setGeomFeatureID] = useState();
  const [updateCode, setUpdateCode] = useState('')

  const [record] = useState({})

  useEffect(() => {
    codeGeneratorForSource().then(id => {
      setSourceCode(id)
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
        frenteLocalGroup: 2,
      }

      group && group.includes('source')
        ? selectedFeature
          ? !selectedFeature.properties.GeomFeaturesID
            ? createGeomFeature(params).then(response => {
                console.log('Response', response)
                if (response.status != 409) {
                  createSource({ ...values, ...response }).then(response => {
                    if (response.message === 'source.add.success') {
                      openNotificationWithIcon(
                        'success',
                        formatMessage({ id: 'source.add.success' })
                      )
                      localForm.resetFields()
                      setUpdateCode('')
                      setOnFinish(true)
                      setJson(null)
                      console.log('selectedFeature on success', selectedFeature)
                    }
                  })
                }
              })
            : openNotificationWithIcon(
                'warning',
                formatMessage({ id: 'source.add.error.withoutPolygon' })
              )
          : openNotificationWithIcon(
              'warning',
              formatMessage({ id: 'source.add.error.withoutPolygon' })
            )
        : openNotificationWithIcon(
            'warning',
            formatMessage({ id: 'É necessário selecionar o layer Origem' })
          )
    })
  }

  return (
    <SourceForm
      handleSave={handleSave}
      record={record}
      sourceCode={sourceCode}
      onTypeChange={onTypeChange}
      close={close}
    ></SourceForm>
  )
}
