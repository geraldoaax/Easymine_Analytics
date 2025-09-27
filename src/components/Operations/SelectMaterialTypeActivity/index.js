import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
// import { formatMessage } from 'umi';
import { fetchMaterialType } from './services/api'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select


/**
 * 
 * @param {object} props
 * @param {function} props.onChange
 * @param {number} props.value
 * @param {boolean} [props.disabled]
 * @param {number} [props.CentroCustoClassificacaoID]
 * @param {number} [props.EspMaterialID]
 * @param {boolean} [props.allowSelectAll]
 * @param {Array<number>|number} [props.OrigemID]
 * @returns 
 */
function SelectMaterialTypeActivity({
  onChange,
  value,
  disabled,
  CentroCustoClassificacaoID,
  EspMaterialID,
  allowSelectAll,
  OrigemID,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    if (
      _.isArray(data) &&
      data.find(({ TipoMaterialID }) => TipoMaterialID === value)
    )
      return

    if (!CentroCustoClassificacaoID && !EspMaterialID) {
      return
    }
    setData([])

    setLoading(true)
    try {
      const result = await fetchMaterialType({
        CentroCustoClassificacaoID,
        EspMaterialID,
        OrigemID: Array.isArray(OrigemID) ? OrigemID[0] : OrigemID,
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
    if (value === -1 && allowSelectAll) {
      return 'TODOS'
    }

    const item = _.find(data, item => item.TipoMaterialID === value)

    return _.get(item, 'Descricao', '')
  }

  useEffect(() => {
    loadData()
  }, [CentroCustoClassificacaoID, EspMaterialID])

  if (disabled) return <StaticSelect value={getSelectedByValue(value)} />

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      placeholder={formatMessage({ id: 'flow.placeholder.typematerial' })}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={typeof value === 'string' ? Number(value) : value}
      disabled={disabled}
    >
      {data.map(item => (
        <Option key={item.TipoMaterialID} value={item.TipoMaterialID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectMaterialTypeActivity)
