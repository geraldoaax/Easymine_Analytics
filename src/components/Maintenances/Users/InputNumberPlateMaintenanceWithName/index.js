import React, { memo, useEffect, useState } from 'react'
import { InputNumber, Row, Select, Typography } from 'antd'
import { formatMessage } from 'umi'
import { fetch } from './services/api'
import { changeConfirmLocale } from 'antd/lib/modal/locale'

const { Text } = Typography
const { Option } = Select

function InputNumberPlateMaintenanceWithName({
  onChange: OnChange,
  value,
  defaultName,
}) {
  const [data, setData] = useState([])
  const [valueInternal, setValueInternal] = useState(0)

  async function loadData() {
    setData([])
    const result = await fetch()
    setData(result)
  }

  const findUserIDbyName = name => {
    const user = _.first(_.filter(data, { Nome: name }))
    const userId = _.get(user, 'UsuarioID', null)
    return userId
  }

  useEffect(() => {
    return () => {}
  }, [])

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    if (defaultName) {
      const userId = findUserIDbyName(defaultName)
      if (userId) {
        onChangeName(userId)
      }
    }
  }, [defaultName, data])

  function onChange(value) {
    let name = ''
    let userId = null
    setValueInternal(value)

    try {
      if (value) {
        const user = data.filter(el => el.Chapa === value)[0]
        name = user.Nome.substring(0, 10)
        userId = user.UsuarioID
      } else {
        name = ''
        userId = null
      }
    } catch (e) {
      name = ''
      userId = null
    }

    OnChange(userId)
  }

  function onChangeName(UsuarioID) {
    const user = _.first(_.filter(data, { UsuarioID }))
    const chapa = _.get(user, 'Chapa')
    const userId = _.get(user, 'UsuarioID')

    if (chapa && userId && typeof OnChange === 'function') {
      setValueInternal(chapa)
      OnChange(userId)
    }
  }

  return (
    <Row>
      <InputNumber
        defaultValue={0}
        style={{ width: '30%', marginTop: 1 }}
        min={0}
        placeholder={formatMessage({ id: 'user.plate' })}
        parser={value => value.replace(/\D/g, '')}
        onChange={onChange}
        value={valueInternal}
      />
      <Select
        // className={styles.inputStyle}
        size="default"
        style={{ width: '70%' }}
        optionFilterProp="children"
        onChange={onChangeName}
        filterOption={(input, option) =>
          option.props.children
            .toString()
            .toLowerCase()
            .indexOf(input.toString().toLowerCase()) >= 0
        }
        value={value}
        showSearch
        // disabled={disabled}
      >
        {data.map(item => (
          <Option value={item.UsuarioID} key={item.UsuarioID}>
            {item.Nome}
          </Option>
        ))}
      </Select>
    </Row>
  )
}
export default memo(InputNumberPlateMaintenanceWithName)
