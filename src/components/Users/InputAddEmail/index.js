/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { memo, useEffect, useState } from 'react'
import { Input } from 'antd'
import { fetch } from './services/api'

function InputAddEmail({ onChange: OnChange, disabled, value }) {
  const [data, setData] = useState([])
  const [email, setEmail] = useState('')

  async function loadData() {
    setData([])
    const result = await fetch()
    setData(result)
  }

  useEffect(() => {
    loadData()
  }, [])

  function onChange(value) {
    let userEmail = ''
    let equipmentId = null

    const dataFilter = data.filter(el => el.Email === value.target.value)[0]
    if (dataFilter) {
      userEmail = dataFilter.Email
      equipmentId = null
    } else {
      userEmail = ''
      equipmentId = value
    }
    OnChange(equipmentId)
    setEmail(userEmail)
  }
  return (
    <>
      <Input disabled={disabled || false} onChange={onChange} value={value} />
    </>
  )
}

export default memo(InputAddEmail)
