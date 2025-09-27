// #region import do react, antd, dva e umi
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { memo, useContext, useState, useEffect, useForm } from 'react'
import { formatMessage } from 'umi'
import { Form, Button, Space } from 'antd'
import _ from 'lodash'

// #endregion

// #region import do ContextApi
import { MapContext } from '../Context/index'
// #endregion

// #region icons
import { CheckOutlined, DeleteOutlined } from '@ant-design/icons'
// #endregion

// #region import dos componentes

import SelectEquipamentTag from './components/EquipmentsRealtime'

import { useSelector } from 'dva'

// #endregion

// #region import dos componentes locais
// #endregion

// #region  component
function Filter({ onUpdateLngLat, onReset }) {
  // #region  Form
  const [form] = Form.useForm()
  const { validateFields, resetFields, getFieldsError, setFieldsValue } = form

  // #endregion

  // #region  ContextApi
  const appcontext = useContext(MapContext)
  // #endregion

  // #region  const
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [equipments, setEquipments] = useState([])
  const [equipmentID, setEquipmentID] = useState()
  // #endregion

  const data = useSelector(state => state.socket.equipmentsRealtime)

  // #region functions

  async function onClose() {
    //appcontext.SetVisibleFilters(false)
  }

  function handleReset() {
    _.isFunction(onReset) && onReset()
    resetFields()
  }

  async function onSubmit() {
    validateFields()
      .then(values => {
        console.log('values', values)
        //setEquipmentID(values.EquipamentoID)

        const newData = data.filter(d => {
          if (d.EquipamentoID === values.EquipamentoID) {
            return true
          } else {
            return false
          }
        })

        console.log('newData:', newData)

        onUpdateLngLat({
          lng: newData[0].Longitude,
          lat: newData[0].Latitude,
        })
      })
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      .catch(errorInfo => {})
    await onClose()
  }
  // #endregion

  useEffect(() => {}, [data, equipmentID])

  return (
    <Form layout="vertical" form={form} name="Filter">
      <Form.Item name="EquipamentoID" rules={[{ required: false }]}>
        <SelectEquipamentTag />
      </Form.Item>

      <Form.Item>
        <Space>
          <Button onClick={onSubmit} icon={<CheckOutlined />}>
            {formatMessage({ id: 'geoprocess.buttom.Apply' })}
          </Button>
          <Button onClick={handleReset} icon={<DeleteOutlined />}>
            {formatMessage({ id: 'geoprocess.buttom.Reset' })}
          </Button>
        </Space>
      </Form.Item>
    </Form>
  )
}
// #endregion

// #region export component
export default memo(Filter)
// #endregion
