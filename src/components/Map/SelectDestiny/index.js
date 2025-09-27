import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import _ from 'lodash'

import styles from './index.less'
import { fetch } from './services/api'
// import { formatMessage } from 'umi';

const { Option } = Select

function SelectDestiny({
  onChange,
  value,
  disabled,
  allowSelectAll = false,
  externalData = null,
  CentroCustoClassificacaoID = null,
  MaterialID = null,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)

    const result = await fetch({ CentroCustoClassificacaoID })

    if (result.length > 0) {
      if (MaterialID) {
        const filtered = result.filter(
          item => item.Parametro5 === MaterialID.toString()
        )
        setData(filtered)
      } else setData(result)
    }
    setLoading(false)
  }

  async function loadExternalData() {
    setData([])
    setLoading(true)

    const result = externalData.filter(({ DestinoID }) => DestinoID !== null)

    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [value, CentroCustoClassificacaoID, MaterialID, externalData])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder="Selecione o Destino"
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
    >
      {allowSelectAll && (
        <Option key={-1} value={-1}>
          TODOS
        </Option>
      )}
      {_.uniqBy(data, 'DestinoID').map(item => (
        <Option key={item.DestinoID} value={item.DestinoID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectDestiny)
