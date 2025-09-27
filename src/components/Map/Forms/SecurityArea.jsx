import React, { useEffect, useState, useContext } from 'react'
import { formatMessage } from 'umi'
import { notification } from 'antd'

import { MapContext } from '@/components/Map/Context'
import SecurityAreaForm from '@/components/Forms/SecurityAreaForm'
import {
  codeGeneratorForSecurityArea,
  createSecurityArea,
  createGeomFeature,
  getSecurityArea,
} from '../services/api'

export default function SecurityArea(props) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars

  const { close } = props

  const {
    polygonName,
    setPolygonType,
    selectedFeature,
    color,
    tableData,
    setTableData,
    onFinish,
    setOnFinish,
    intersection,
    setIntersection,
    resetClimates,
    setResetClimates,
    group,
    setJson,
  } = useContext(MapContext)

  const [securityAreaCode, setSecurityAreaCode] = useState('')
  const [record] = useState({})
  const [updateCode, setUpdateCode] = useState('')
  const [speedArray, setSpeedArray] = useState([])
  const [speedMinArray, setSpeedMinArray] = useState([])
  const [climaIdArray, setClimaIdArray] = useState([])
  const [distanceArray, setDistanceArray] = useState([])
  const [formValues, setFormValues] = useState([])
  const [polygonData, setPolygonData] = useState([])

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

  const checkState = async int => {
    //console.log("intersection", intersection);

    if (int == true) return false
    else return true
  }

  useEffect(() => {
    codeGeneratorForSecurityArea().then(id => {
      setSecurityAreaCode(id)
      setUpdateCode(id)
      setOnFinish(false)

      //

      setSpeedArray(null)
      setSpeedMinArray(null)
      setClimaIdArray(null)
      setDistanceArray(null)
      setTableData([])

      //console.log('entrou aqui', tableData);
    })
  }, [updateCode, resetClimates])

  useEffect(() => {
    let speedAux = []
    let speedMinAux = []
    let distanceAux = []
    let idAux = []

    tableData.length > 1
      ? tableData.forEach(value => {
          speedAux.push(value.speed)
          speedMinAux.push(value.speedMin)
          distanceAux.push(value.distance)
          idAux.push(value.key)
          setSpeedArray(speedAux)
          setSpeedMinArray(speedMinAux)
          setClimaIdArray(idAux)
          setDistanceArray(distanceAux)
        })
      : null
  }, [tableData])

  const componentToHex = c => {
    const hex = c.toString(16)
    return hex.length === 1 ? `0${hex}` : hex
  }

  const rgbToHex = (r, g, b) =>
    `#${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`

  const handleSave = async localForm => {
    let ClimaID = climaIdArray
    let Velocidade = speedArray
    let VelocidadeMin = speedMinArray
    let Distancia = distanceArray

    let newColor = rgbToHex(color.r, color.g, color.b)

    group && group.includes('security')
      ? selectedFeature
        ? !selectedFeature.properties.GeomFeaturesID
          ? (await checkState(intersection))
            ? localForm.validateFields().then(values => {
                setFormValues(values)
                const params = {
                  description: values.description,
                  active: values.active,
                  color: rgbToHex(color.r, color.g, color.b),
                  GeomSymbolizerID: 25,
                  typeSymbolizerID: 'POLYGON',
                  feature: selectedFeature,
                  refCode: securityAreaCode,
                  group: polygonName,
                }

                //console.log('Selected Feature', selectedFeature)
                tableData.length > 1
                  ? //createGeomFeature(params).then(GeomFeatureID =>
                    createSecurityArea({
                      ...values,
                      //GeomFeatureID,
                      ClimaID,
                      Velocidade,
                      VelocidadeMin,
                      Distancia,
                      selectedFeature,
                      securityAreaCode,
                      newColor,
                    }).then(response => {
                      if (response.message === 'securityArea.add.success') {
                        openNotificationWithIcon(
                          'success',
                          formatMessage({ id: 'securityArea.add.success' })
                        )
                        localForm.resetFields()
                        setUpdateCode('')
                        setOnFinish(true)
                        setJson(null)
                        setResetClimates(Math.random() * 2.5)
                        setTableData([])
                      }
                    })
                  : // ) **
                    openNotificationWithIcon(
                      'warning',
                      formatMessage({ id: 'securityArea.add.error.Climate' })
                    )
              })
            : openNotificationWithIcon(
                'warning',
                formatMessage({ id: 'securityArea.add.errorIntersection' })
              )
          : openNotificationWithIcon(
              'warning',
              formatMessage({ id: 'securityArea.add.error.withoutPolygon' })
            )
        : openNotificationWithIcon(
            'warning',
            formatMessage({ id: 'securityArea.add.error.withoutPolygon' })
          )
      : openNotificationWithIcon(
          'warning',
          formatMessage({
            id: 'securityArea.add.errorLayer',
          })
        )
  }

  return (
    <SecurityAreaForm
      close={close}
      handleSave={handleSave}
      record={record}
      securityAreaCode={securityAreaCode}
    />
  )
}
