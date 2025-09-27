import React, { useState, useEffect } from 'react'
import { formatMessage } from 'umi'
import { Select, Typography } from 'antd'
import styles from './index.less'
import { StaticSelect } from '../StaticSelect'
import { fetchValidity } from './services/api'
import { TUseState } from '@/types'
import { TWeightingManagerValidity } from './services/types'
import moment from 'moment'
import { getDefaultDateFormat, getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { TWeightingManagerValidityProps } from './types'
import { ColorText } from '../ColorText'


const { Option } = Select
const { Text } = Typography


/**
 * @param {TWeightingManagerValidityProps} props
 * @returns {JSX.Element}
 */
export const SelectWeightManagerValidity = ({ value, onChange, disabled = false, allowSelectAll = false, refresh }) => {

  /**
   * @type {TUseState<TWeightingManagerValidity[]>}
   */
  const [data, setData] = useState([])

  const [loading, setLoading] = useState(false)

  const loadData = async () => {
    setLoading(true)
    try {
      const res = await fetchValidity()
      if (Array.isArray(res)) {
        setData(res)
      } else {
        setData([])
      }
    } catch (error) {
      console.error('SelectWeightManagerValidity', error)
    } finally {
      setLoading(false)
    }
  }

  /**
   * 
   * @param {TWeightingManagerValidity} value 
   * @returns {string}
   */
  const formatValue = (value) => {
    const defaultFormat = getDefaultDateTimeFormat()
    const strStart = moment.utc(value.DataInicial).format(defaultFormat)
    const strEnd = moment.utc(value.DataFinal).format(defaultFormat)
    const description = value.Descricao || ''

    return (
      <div>
        <Text >{strStart}</Text>
        <span> {formatMessage({ id: 'expressions.range.connection' })} </span>
        <Text color="blue">{strEnd}</Text>
        <span>: </span>
        <Text strong style={{ color: '#EFA700' }}>{description}</Text>
      </div>
    )
    // return `${strStart} ${formatMessage({ id: 'expressions.range.connection' })} ${strEnd}:  ${description}`
  }


  /**
   * 
   * @param {TWeightingManagerValidity | undefined | null} value 
   * @returns {string}
   */
  const getSelectedByValue = (value) => {
    if (!value && allowSelectAll) {
      return formatMessage({ id: 'expressions.all' })
    }

    const id = typeof value == 'string' ? value : value.ValidityId
    const item = data.find(item => id && item.ValidityId === id)

    if (!item) return ''



    return formatValue(item)
  }


  useEffect(() => {
    loadData().catch(console.error)
  }, [refresh])

  const handleOnChange = value => {
    const item = data.find(item => item.ValidityId === value)
    onChange && onChange(item)
  }

  if (disabled) return <StaticSelect value={getSelectedByValue(value)} />


  return (
    <Select
      style={{ minWidth: 600 }}
      className={styles.inputStyle}
      showSearch
      size="default"
      optionFilterProp="children"
      onChange={handleOnChange}
      placeholder={formatMessage({ id: 'weighting.manager.validity.placeholder' })}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value?.ValidityId || null}
      disabled={disabled}
    >
      {allowSelectAll && (
        <Option key="TODOS" value={null}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}

      {data.map(item => {
        return (
          <Option key={item.ValidityId} value={item.ValidityId}>
            {formatValue(item)}
          </Option>
        )
      })}
    </Select>
  )

}


