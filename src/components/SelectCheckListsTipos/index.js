import React, { memo, useEffect, useState } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import { fetchCheckListsTipos } from './services/api'
import styles from './index.less'

const { Option } = Select

function SelectCheckListsTipos({
  onChange,
  value,
  disabled,
  report,
  dataCheckListsType,
  checkListTypeID,
  allowSelectAll = false,
  allowClear = false,
  truckmod = 0,
}) {
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetchCheckListsTipos()
    setData(result)
    setLoading(false)
  }

  function getSelect(dataCheckListsType) {
    const uniqueSelectItens = [
      ...new Set(dataCheckListsType.map(data => data.Descricao)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataCheckListsType)
    } else {
      loadData()
    }
  }, [value, checkListTypeID, dataCheckListsType, truckmod])

  return (
    <Select
      style={{ minWidth: 200 }}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'checkListsItens.select.checklisttype',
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
    >
      {(report || allowSelectAll) && (
        <Option key={-1} value={-1}>
          {formatMessage({ id: 'expressions.all' })}
        </Option>
      )}
      {report
        ? select.map(item => (
            <Option key={item} value={item}>
              {item}
            </Option>
          ))
        : data.map(item => (
            <Option key={item.CheckListTipoID} value={item.CheckListTipoID}>
              {item.Descricao}
            </Option>
          ))}
    </Select>
  )
}

export default memo(SelectCheckListsTipos)
