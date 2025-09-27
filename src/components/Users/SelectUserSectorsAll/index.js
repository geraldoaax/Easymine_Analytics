import { StaticSelect } from '@/components/StaticSelect'
import { notification, Select } from 'antd'
import { useSelector } from 'dva'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
import { fetchSector } from './services/api'

const { Option } = Select
const TAG_SECTOR_ALL_ID = 'SelectUsersSectors.UsuarioSetorID'

const openNotificationWithIcon = (type, returnMenssage, returnDescription) => {
  notification[type]({
    message: returnMenssage,
    description: returnDescription,
  })
}

export const SelectUsersSectorsAll = ({
  onChange,
  value,
  disabled,
  allowClear = false,
  allowSelectAll = false,
}) => {
  const currentUser = useSelector(state => state.user.currentUser)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  const loadData = async () => {
    setData([])
    setLoading(true)

    try {
      const result = await fetchSector()

      if (_.isArray(result) && result.length > 0) {
        setData(result)
      }
    } finally {
      setLoading(false)
    }
  }

  const getLastUserId = () => {
    const result = localStorage.getItem(TAG_SECTOR_ALL_ID)
    if (!result || isNaN(result)) return null
    return Number(result)
  }

  const persistUserId = UsuarioSetorID => {
    localStorage.setItem(TAG_SECTOR_ALL_ID, UsuarioSetorID)
  }

  useEffect(() => {
    if (value && data.find(({ UsuarioSetorID }) => UsuarioSetorID === value)) {
      return
    }

    loadData().catch(error => {
      openNotificationWithIcon('error', 'Erro', error.message)
    })
  }, [value])

  return (
    <>
      {disabled ? (
        <StaticSelect value={getSelectedByValue(value)} />
      ) : (
        <Select
          data-test-id="select-users-sectors-all"
          style={{ minWidth: 200 }}
          className={styles.inputStyle}
          showSearch
          placeholder={formatMessage({
            id: 'equipment.designation.label.sectorID.placeholder',
          })}
          size="default"
          optionFilterProp="children"
          onChange={id => {
            persistUserId(id)
            onChange && onChange(id)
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
          allowClear={allowClear}
        >
          {allowSelectAll && (
            <Option value={-1} key={-1}>
              {formatMessage({
                id: 'expressions.all',
              })}
            </Option>
          )}

          {data.map(item => (
            <Option key={item.UsuarioSetorID} value={item.UsuarioSetorID}>
              {item.Descricao}
            </Option>
          ))}
        </Select>
      )}
    </>
  )
}
