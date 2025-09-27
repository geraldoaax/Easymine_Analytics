import { useEffect, useState, ReactNode } from "react";
import { Select, } from "antd";
import styles from "./index.less";
import { formatMessage } from 'umi'
import { TUseState } from "@/types";
import { StaticSelect } from "@/components/StaticSelect";
import { SelectBaseProps } from './types'

const { Option } = Select


/** 
 * @param {SelectBaseProps<ReactNode,object>} props 
 * @returns {JSX.Element}
 */
export function SelectBase({
  value,
  disabled,
  list,
  extractKey,
  extractLabel,
  extractValue,
  defaultAllValue,
  customFilter,
  allowSelectAll = false,
  style,
  ...rest

}) {

  const [loading, setLoading] = useState(false)
  /**
   * @type {TUseState<TQuery[]>}
   */
  const [data, setData] = useState([])

  async function loadData() {

    try {
      setLoading(true)

      const result = await list()

      if (Array.isArray(result)) {

        setData(customFilter ? customFilter(result) : result)

      } else {
        console.error('Invalid data', result)
        setData([])
      }
    } catch (error) {
      console.error(error)
      setData([])
    }
    finally {
      setLoading(false)
    }
  }

  /**
   * @type {(value: TValue | undefined | null) => string}
   */
  function getSelectedByValue(value) {

    if (allowSelectAll && value === defaultAllValue) return formatMessage({ id: 'expressions.all' })


    if (value === undefined || value === null) return ''

    const item = data.find(item => value && extractValue(item) === value)
    return item ? extractLabel(item) : ''
  }

  useEffect(() => {
    loadData()
  }, [value, list])

  if (disabled) return <StaticSelect value={getSelectedByValue(value)} style={style} />

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      // placeholder={formatMessage({
      //   id: 'activity.placeholder.selectActivityType',
      // })}
      optionFilterProp="children"
      filterOption={(input, option) =>
        option ?
          option.props.children
            .toString()
            .toLowerCase()
            .indexOf(input.toString().toLowerCase()) >= 0
          : false
      }
      loading={loading}
      value={value}
      allowClear={true}
      style={style}
      {...rest}
    >
      {allowSelectAll && (
        <Option key={"-1"} value={defaultAllValue}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {data.map(item => (
        <Option key={extractKey(item)} value={extractValue(item)}>
          {extractLabel(item)}
        </Option>
      ))}
    </Select>
  )
}

