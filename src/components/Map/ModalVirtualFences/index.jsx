import React, { PureComponent, useContext, useEffect, useState } from 'react'
import {
  Divider,
  Checkbox,
  Radio,
  Modal,
  notification,
  List,
  Input,
  Typography,
} from 'antd'
import request from '@/utils/request'
import { MapContext } from '@/components/Map/Context'

import { formatMessage } from 'umi'
import {} from 'antd'
import _ from 'lodash'
import { GeoContext } from '@/pages/Operation/controls/GeoProcess/contexts/GeoContext'

import { listVirtualFences, updateVirtualFences } from '../services/api'

const { Text } = Typography

export const ModalVirtualFence = () => {
  //#region ContextApi
  const appcontext = useContext(GeoContext)
  const {
    hideVirtualFences,
    visibleVirtualFence: open,
    GlobalMapReset,
  } = appcontext

  const [checked, setChecked] = useState([])
  const [search, setSearch] = useState('')
  const [filterData, setFilterData] = useState([])
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  const [value, setValue] = useState(-1)

  //#endregion

  const radioStyle = {
    display: 'inline',
    height: '30px',
    lineHeight: '30px',
    fontSize: 16,
    color: '#BBB',
    marginButton: '10px',
  }

  //#region functions

  function reload() {
    GlobalMapReset()
  }

  async function loadData() {
    setLoading(true)
    try {
      const result = await listVirtualFences()

      if (_.isArray(result)) {
        setData(result)
      } else {
        setData([])
      }
    } catch (err) {
      setData([])
      openNotificationWithIcon(
        'error',
        formatMessage({
          id: 'map.error.virtualFence.search',
          err,
        })
      )
    } finally {
      setLoading(false)
    }
  }

  function filterList() {
    const updatedList = data.filter(
      item =>
        item.Descricao.toLowerCase().search(search.toLowerCase()) !== -1 &&
        (value === -1 || !!value === item.Ativo)
    )
    setFilterData(updatedList)
  }

  function handleCancel() {
    hideVirtualFences()
    setTimeout(() => {
      reload()
    }, '1')
  }

  async function handleChange(item, e) {
    const checked = e.target.checked

    await updateVirtualFences({ ID: item.ID, Ativo: checked })

    loadData()
  }

  //#endregion

  useEffect(() => {
    filterList()
  }, [data, search, value])

  useEffect(() => {
    loadData()
  }, [open])

  return (
    <Modal
      width={'40%'}
      open={open}
      title={formatMessage({ id: 'map.label.virtualFence' })}
      onCancel={handleCancel}
      footer={null}
    >
      <h1>{formatMessage({ id: 'map.label.virtualFence.search' })}</h1>
      <Input
        placeholder={formatMessage({ id: 'expressions.highlight' })}
        allowClear
        onChange={e => {
          setSearch(e.target.value)
        }}
        value={search}
      />
      <Radio.Group
        value={value}
        onChange={value => setValue(value.target.value)}
        key={value}
      >
        <Radio key={value} style={radioStyle} value={1}>
          Ativo
        </Radio>
        <Radio key={value} style={radioStyle} value={0}>
          Inativo
        </Radio>
        <Radio key={value} style={radioStyle} value={-1}>
          {formatMessage({
            id: 'expressions.all',
          })}
        </Radio>
      </Radio.Group>
      <Divider variant="middle" style={{ 'background-color': '#BBB' }} />
      <h2>{formatMessage({ id: 'map.label.virtualFenceRegistered' })}</h2>
      <List
        itemLayout="horizontal"
        dataSource={filterData}
        renderItem={item => (
          <List.Item key={item.ID}>
            <List.Item.Meta
              avatar={
                <Checkbox
                  value={item.Ativo}
                  onChange={e => handleChange(item, e)}
                  checked={item.Ativo}
                />
              }
              description={item.Descricao}
              key={item.ID}
            />
          </List.Item>
        )}
      />
    </Modal>
  )
}
