import { notification, Select } from 'antd'
import { useSelector } from 'dva'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
import { fetchSectorPermissionByUserId } from './services/api'

const { Option } = Select
const TAG_SECTOR_ID = 'SelectUsersSectors.UsuarioSetorID'

function SelectPermissionsGroups({
  onChange,
  value,
  disabled,
  initialValue,
  autoSelect,
  report,
  dataSetorID,
  setorID,
}) {
  const currentUser = useSelector(state => state.user.currentUser)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  const [select, setSelect] = useState([])

  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  function persistUserId(UsuarioSetorID) {
    localStorage.setItem(TAG_SECTOR_ID, UsuarioSetorID)
  }

  function getLastUserId() {
    const result = localStorage.getItem(TAG_SECTOR_ID)
    if (!result || isNaN(result)) return null
    return Number(result)
  }

  async function loadData() {
    setData([])
    setLoading(true)
    const result = await fetchSectorPermissionByUserId()
    if (result.length > 0) {
      setData(result)
      if (autoSelect && !value) {
        const select = _.first(result)

        return onChange(select?.USUARIOPERMISSAOID)
      }
    }
    setLoading(false)
  }

  function getSelect(dataSetorID) {
    const uniqueSelectItens = [
      ...new Set(dataSetorID.map(data => data.USUARIOPERMISSAOID)),
    ]
    return setSelect(uniqueSelectItens)
  }

  useEffect(() => {
    if (report) {
      getSelect(dataSetorID)
    } else {
      loadData()
    }
  }, [value, setorID, dataSetorID])

  return (
    <Select
      style={{ minWidth: 200 }}
      defaultValue={initialValue}
      className={styles.inputStyle}
      showSearch
      placeholder="Selecione o Grupo Permissão"
      size="default"
      optionFilterProp="children"
      onChange={id => {
        persistUserId(id)
        onChange && onChange(id)
      }}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      // allowClear={true}
    >
      {report
        ? select.map(item => (
            <Option key={item} value={item}>
              {item}
            </Option>
          ))
        : data.map(item => (
            <Option
              key={item.USUARIOPERMISSAOID}
              value={item.USUARIOPERMISSAOID}
            >
              {item.DESCRICAO}
            </Option>
          ))}
    </Select>
  )
}

export default memo(SelectPermissionsGroups)
