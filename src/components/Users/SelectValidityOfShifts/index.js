import { notification, Select } from 'antd'
import { useSelector } from 'dva'
import React, { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'
// import { formatMessage } from 'umi';
import { fetchShifts } from './services/api'

const { Option } = Select

function SelectValidityOfShifts({
  onChange,
  value,
  disabled,
  initialValue,
  placeholder,
  width_px,
}) {
  const currentUser = useSelector(state => state.user.currentUser)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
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

    const userID = currentUser.UsuarioID
    if (userID) {
      const result = await fetchShifts()
      if (_.isArray(result) && result.length > 0) {
        setData(result)
      } else {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'Shifts.get.error' }),
          ''
        )
      }
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value])

  return (
    <Select
      defaultValue={initialValue}
      className={styles.inputStyle}
      showSearch
      placeholder={placeholder}
      size="default"
      optionFilterProp="children"
      onChange={(e) => onChange(e, data.find(({ TurnoVigenciaID: id }) => id === e))}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      style={{ width: width_px ? width_px : 200 }}
    >
      {data.map(item => (
        <Option key={item.TurnoVigenciaID} value={item.TurnoVigenciaID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}

export default memo(SelectValidityOfShifts)
