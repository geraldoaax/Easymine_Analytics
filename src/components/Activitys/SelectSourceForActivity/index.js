import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'
import { fetch, fetchSourceSubclassification } from './services/api'
import { TUseState } from '@/types'
import { TSourceItem, TSourceItemGrouped } from './services/types'
import { groupBy } from './functions'

const { Option } = Select

/**
 *
 * @param {object} props
 * @param {(value:number|null)=>void} props.onChange
 * @param {number|number[]|null} props.value
 * @param {boolean} [props.disabled]
 * @param {number} props.CentroCustoClassificacaoID
 * @param {number} [props.MaterialID]
 * @param {number} [props.SourceSubclassificationID]
 * @param {boolean} [props.allowSelectAll]
 * @param {object[]|null} [props.externalData]
 * @param {boolean} [props.allowClear]

 * @param {boolean} [props.enableCuttingMiningMode]
 * @param {{ value:number, label:string}} [props.extraOption] 
 * @returns
 */
function SelectSourceForActivity({
  onChange,
  value,
  disabled,
  CentroCustoClassificacaoID,
  MaterialID,
  SourceSubclassificationID,
  allowSelectAll = false,
  externalData = null,
  allowClear = true,
  enableCuttingMiningMode = false,
  showCutMiningFront,
  extraOption,
  ...rest
}) {
  const [loading, setLoading] = useState(false)
  /**
   * @type {TUseState<TSourceItemGrouped[]>}
   **/
  const [data, setData] = useState([])


  /**
   * 
   * @param {string} id 
   */
  async function handleChange(id) {

    if (typeof id !== 'string') {
      return onChange && onChange(null, data)
    }

    const parsedId = id.split(',').map(Number)

    onChange && onChange(parsedId.length === 1 ? parsedId[0] : parsedId, data)
  }

  async function loadData() {

    if (!CentroCustoClassificacaoID && (!SourceSubclassificationID && !MaterialID && !enableCuttingMiningMode)) {
      return setData([])
    }

    /**
     * @type {TSourceItem[]}
     **/
    let result = []

    try {
      setLoading(true)

      if (SourceSubclassificationID) {
        result = await fetchSourceSubclassification({
          CentroCustoClassificacaoID,
          SourceSubclassificationID,
        })
      } else if (MaterialID) {
        result = await fetch({ CentroCustoClassificacaoID, MaterialID })
      } else {
        result = await fetch({ CentroCustoClassificacaoID })
      }


      if (enableCuttingMiningMode) {
        result = await fetch({ CentroCustoClassificacaoID, ModoCorteLavra: true, MaterialID: -1 })
      }


      if (Array.isArray(result)) {
        const sortedResult = result.sort((a, b) =>
          a.Descricao.localeCompare(b.Descricao)
        )

        setData(enableCuttingMiningMode ? groupBy(sortedResult, 'Descricao', 'OrigemID') : sortedResult)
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

  async function loadExternalData() {
    setData([])
    setLoading(true)

    const result = externalData
      .filter(({ OrigemID }) => OrigemID !== null)
      .sort((a, b) => a.Descricao.localeCompare(b.Descricao))

    setData(result || [])
    setLoading(false)
  }

  useEffect(() => {
  }, [data])

  useEffect(() => {
    _.isArray(externalData) ? loadExternalData() : loadData()
  }, [CentroCustoClassificacaoID, externalData, MaterialID])

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'activity.select.validationSource',
      })}
      size="default"
      optionFilterProp="children"

      onChange={handleChange}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value !== null && value !== undefined ? String(value) : value}
      disabled={disabled}
      allowClear={allowClear}
      {...rest}
    >
      {allowSelectAll && (
        <Option key={String(-1)} value={String(-1)}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {extraOption && (
        <Option key={extraOption.value} value={String(extraOption.value)}>
          {extraOption.label}
        </Option>
      )}
      {_.uniqBy(data).map(item => (
        <Option key={String(item.OrigemID)} value={String(item.OrigemID)}>
          {`${item.Descricao}${showCutMiningFront && item.Parametro1 ? ` (${item.Parametro1})` : ''} ${Array.isArray(item.OrigemID) ? `(${item.OrigemID.length})` : ''}`}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectSourceForActivity)
