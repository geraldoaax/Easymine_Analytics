import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetch } from './services/api'
import { TUseState } from '@/types'
import { TSourceItem, TSourceItemGrouped } from './services/types'

const { Option } = Select

/**
 *
 * @param {object} props
 * @param {(value:number|null)=>void} props.onChange
 * @param {number|number[]|null} props.value
 * @returns
 */
function CustomSelectSource({ onChange, value, ...rest }) {
  const [loading, setLoading] = useState(false)
  /**
   * @type {TUseState<TSourceItemGrouped[]>}
   **/
  const [data, setData] = useState([])

  async function loadData() {
    try {
      setLoading(true)
      /**
       * @type {TSourceItem[]}
       **/
      const result = await fetch({ CentroCustoClassificacaoID: -1 })

      if (Array.isArray(result)) {
        const sortedResult = result.sort((a, b) =>
          a.Descricao.localeCompare(b.Descricao)
        )
        setData(sortedResult)
      } else {
        setData([])
      }
    } catch (error) {
      console.error(error)
      setData([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  return (
    <Select
      style={{ minWidth: 300 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'activity.select.validationSource',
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
      {...rest}
    >
      {_.uniqBy(data).map(item => (
        <Option key={item.OrigemID} value={item.OrigemID}>
          {`${item.Descricao}${item.Parametro1 ? ` (${item.Parametro1})` : ''}`}
        </Option>
      ))}
    </Select>
  )
}

export default memo(CustomSelectSource)
