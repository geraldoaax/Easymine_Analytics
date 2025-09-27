import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { getEquipmentsByLocal } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectEquipmentsByLocal({
  onChange,
  getDataEquipment,
  TanqueLocalID,
  MaterialID,
  value,
  disabled,
  EquipamentoID,
  allowSelectAll = false,
  allowClear = false,
  showInactive = false,
  disableInactive = true,
  size = "default",
  placeholder = formatMessage({ id: 'equipment.tag.placeholder' })
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)
    try {
      if (TanqueLocalID && TanqueLocalID !== -1 && MaterialID && MaterialID !== -1) {
        await getEquipmentsByLocal({}, TanqueLocalID)
          .then(result => {
            if (result && result.length) {
              result.sort((a, b) =>
                (String(a.TagPrefixo + '-' + a.TagNumero).toLowerCase())
                  .localeCompare(
                    String(b.TagPrefixo + '-' + b.TagNumero).toLowerCase(),
                    getLocale(),
                    { numeric: true }
                  )
              )
              setData(result.filter(({ EquipamentoID, Materiais }) =>
                EquipamentoID !== 0
                && Materiais.find(({ MaterialID: id }) => id === MaterialID)
              ))

              if (value != -1) {
                getDataEquipment && getDataEquipment(result.find(({ EquipamentoID }) => EquipamentoID === value))
              }
            }
          })
          .catch(err => console.log(err))
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [MaterialID])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={placeholder}
      size={size}
      allowClear={allowClear}
      optionFilterProp="children"
      onChange={(value) => {
        onChange(value)
        getDataEquipment && getDataEquipment(data.find(({ EquipamentoID }) => EquipamentoID === value))
      }}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      data-test-id="select-equipment"
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all', })}
        </Option>
      )}
      {
        data.map(item => (
          <Option
            key={item.EquipamentoID}
            value={item.EquipamentoID}
            disabled={disableInactive && !item.Ativo}
            hidden={!showInactive && !item.Ativo}
          >
            {item.TagPrefixo + '-' + item.TagNumero}
          </Option>
        ))}
    </Select>
  )
}

export default memo(SelectEquipmentsByLocal)
