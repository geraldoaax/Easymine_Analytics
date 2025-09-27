import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage, history } from 'umi'
import { fetch } from './services/api'
import { StaticSelect } from '@/components/StaticSelect'

const { Option } = Select

/**
 *
 * @param {object} props
 * @param {number} props.SectorID - ID of the sector to filter classifications
 * @param {function} props.onChange - Callback function when the selection changes
 * @param {number} props.value - Currently selected classification ID
 * @param {boolean} [props.disabled] - Whether the select is disabled
 * @param {Array<string>} [props.blacklist] - Classifications to exclude from the options
 * @param {Array<string>} [props.whitelist] - Classifications to include in the options
 * @param {boolean} [props.onlyWithMaterial=false] - Whether to only show classifications with associated materials
 * @param {number|null} [props.origemId] - ID of the origin to filter classifications
 * @returns
 */
function SelectActivityClassification({
  SectorID,
  onChange,
  value,
  disabled,
  blacklist = [],
  whitelist,
  onlyWithMaterial = false,
  origemId,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])

  async function loadData() {
    if (
      _.isArray(data) &&
      data.find(
        ({ CentroCustoClassificacaoID }) => CentroCustoClassificacaoID === value
      )
    )
      return

    setData([])

    setLoading(true)

    const _origemId = Array.isArray(origemId) ? origemId[0] : origemId

    let result = await fetch({ onlyWithMaterial, origemId })

    if (_.isArray(result) && result.length > 0) {
      if (whitelist && whitelist.length > 0) {
        result = result.filter(item =>
          whitelist.find(id => item.CentroCustoClassificacaoID === parseInt(id))
        )
      }

      const resultFilters = result.filter(
        item =>
          item.Ativo === true &&
          (SectorID ? SectorID === item.SetorID : true) &&
          (_.isEmpty(blacklist) ||
            !blacklist.find(
              Classificacao => item.Classificacao === Classificacao
            ))
      )
      setData(resultFilters)
    }
    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [whitelist, SectorID, onlyWithMaterial])

  if (!loading && data.length === 0)
    return (
      <StaticSelect
        value={formatMessage({ id: 'parameter.check.84' })}
        onClick={() => {
          history.push('/dashboard/basic/configuration/registers/Parameters')
        }}
      />
    )

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'activity.select.validationCostCenter',
      })}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      allowClear={true}
    >
      {data.map(item => (
        <Option
          key={item.CentroCustoClassificacaoID}
          value={item.CentroCustoClassificacaoID}
        >
          {item.Classificacao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectActivityClassification)
