import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { StaticSelect } from '@/components/StaticSelect'
import { fetchCyclos } from './services/api'
import moment from 'moment'

const { Option } = Select

function SelectCyclo({
  onChange,
  value,
  disabled,
  allowSelectAll,
  startDate,
  endDate,
  equipmentId,
  sectorId,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {

    setData([])

    setLoading(true)

    try {
      const result = await fetchCyclos({
        dateStart: moment(startDate).format('YYYYMMDD HH:mm:ss'),
        dateEnd: moment(endDate).format('YYYYMMDD HH:mm:ss'),
        equipmentId: equipmentId || -1,
        sectorId: sectorId || -1,
      })

      if (_.isArray(result) && result.length > 0) {
        setData(result)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  function getSelectedByValue(value) {
    if (!value && allowSelectAll) {
      return 'TODOS'
    }

    const item = _.find(data, item => value && item.CicloID === value.CicloID)

    return _.get(item, 'CicloID', '')
  }

  function handleOnChange(CicloID) {
    const item = _.find(data, item => item.CicloID === CicloID)
    onChange && onChange(item)
  }

  useEffect(() => {
    loadData()
  }, [startDate, endDate, equipmentId, sectorId])

  if (disabled) return <StaticSelect value={getSelectedByValue(value)} />

  return (
    <Select
      style={{ minWidth: 300 }}
      className={styles.inputStyle}
      showSearch
      size="default"
      optionFilterProp="children"
      onChange={handleOnChange}
      placeholder={formatMessage({ id: 'cycle.id.placeholder' })}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      // value={typeof value === 'string' ? Number(value) : value}
      value={value?.CicloID || null}
      disabled={disabled}
    >
      {allowSelectAll && (
        <Option key="TODOS" value={null}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}

      {data.map(item => {
        return (
          <Option key={item.CicloID} value={item.CicloID}>
            {item.CicloID}
          </Option>
        )
      })}
    </Select>
  )
}

export default memo(SelectCyclo)
