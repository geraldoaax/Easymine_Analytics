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
  userPermissionID,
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

  async function loadData() {
    setData([])
    setLoading(true)
    const result = await fetchSectorPermissionByUserId({ userPermissionID })
    if (result.length > 0) {
      setData(result)
      if (autoSelect && !value) {
        const select = _.first(result)
        setLoading(false)
        return onChange(select?.UsuarioID)
      }
    }
    setLoading(false)
  }

  function getSelect(dataSetorID) {
    const uniqueSelectItens = [
      ...new Set(dataSetorID.map(data => data.UsuarioID)),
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
      className={styles.inputStyle}
      showSearch
      size="default"
      optionFilterProp="children"
      onChange={id => {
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
      {data.map(item => (
        <Option key={item.UsuarioID} value={item.UsuarioID}>
          {item.Nome}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectPermissionsGroups)
