import { StaticSelect } from '@/components/StaticSelect'
import { notification, Select } from 'antd'
import { useSelector } from 'dva'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
import { fetchMaintenanceServices } from './services/api'

const { Option } = Select
const TAG_SECTOR_ALL_ID = 'SelectUsersSectors.ServicoManutencaoID'

const openNotificationWithIcon = (type, returnMenssage, returnDescription) => {
  notification[type]({
    message: returnMenssage,
    description: returnDescription,
  })
}

export const SelectMaintenanceServices = ({
  onChange,
  value,
  disabled,
  CategoriaID = -1,
  allowClear = false,
  allowSelectAll = false,
}) => {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  const loadData = async () => {
    setData([])
    setLoading(true)

    try {
      const result = await fetchMaintenanceServices({ CategoriaID })

      if (_.isArray(result) && result.length > 0) {
        setData(result)
      }
    } finally {
      setLoading(false)
    }
  }

  function getSelectedByValue(value) {
    if (value === -1 && allowSelectAll) {
      return 'TODOS'
    }

    return _.get(
      _.find(data, item => _.get(item, 'ServicoManutencaoID') === value),
      'Servico',
      ''
    )
  }

  useEffect(() => {
    if (
      value &&
      data.find(({ ServicoManutencaoID }) => ServicoManutencaoID === value)
    ) {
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
          style={{ minWidth: 200 }}
          className={styles.inputStyle}
          showSearch
          placeholder={formatMessage({
            id: 'maintenance.schedule.placeholder.selectService',
          })}
          size="default"
          optionFilterProp="children"
          onChange={onChange}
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
            <Option
              key={item.ServicoManutencaoID}
              value={item.ServicoManutencaoID}
            >
              {item.Servico}
            </Option>
          ))}
        </Select>
      )}
    </>
  )
}
