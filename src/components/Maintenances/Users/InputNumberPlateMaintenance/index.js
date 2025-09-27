import React, { memo, useEffect, useState } from 'react'
import { InputNumber, Typography } from 'antd'
import { formatMessage } from 'umi'
import { fetch } from './services/api'

const { Text } = Typography

function InputNumberPlateMaintenance({ onChange: OnChange, value }) {
  const [data, setData] = useState([])
  const [name, setName] = useState('')
  const [valueInternal, setValueInternal] = useState(0)

  async function loadData() {
    setData([])
    const result = await fetch()
    setData(result)
  }

  useEffect(() => {
    return () => {}
  }, [])

  useEffect(() => {
    loadData()
  }, [])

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
    setName(name)
  }
  return (
    <>
      <InputNumber
        defaultValue={0}
        style={{ minWidth: 50 }}
        min={0}
        //placeholder={formatMessage({ id: 'user.plate' })}
        parser={value => value.replace(/\D/g, '')}
        onChange={onChange}
        value={valueInternal}
      />
      <Text type="secondary">
        {' '}
        {name || formatMessage({ id: 'user.name' })}{' '}
      </Text>
    </>
  )
}
export default memo(InputNumberPlateMaintenance)
