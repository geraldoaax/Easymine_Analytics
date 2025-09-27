import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
// import { formatMessage } from 'umi';
import moment from 'moment'
import _ from 'lodash'
import { standardizationWords } from '@/utils/string'
import { fetch } from './services/api'
import styles from './index.less'
import { formatMessage } from 'umi'

const { Option } = Select

function SelectOperationActivityWithDates({
  onChange,
  value,
  disabled,
  EquipamentoID = null,
  allowClear = false,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    setData([])

    setLoading(true)
    if (_.isNumber(EquipamentoID)) {
      const result = await fetch({ equipmentID: EquipamentoID })

      if (result.length > 0) {
        setData(result)
      }
    }
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [EquipamentoID])

  return (
    <Select
      className="inputStyle"
      showSearch
      placeholder={formatMessage({ id: 'flow.placeholder.operation' })}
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
      {data.map(item => (
        <Option key={item.OperacaoID} value={item.OperacaoID}>
          <p>{`${
            item.Descricao
              ? standardizationWords(item.Descricao).substring(60, 0)
              : ''
          }...`}</p>
          alocado em: {moment.utc(item.DataInicio).format('L')}{' '}
          {moment.utc(item.DataInicio).format('LTS')}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectOperationActivityWithDates)
