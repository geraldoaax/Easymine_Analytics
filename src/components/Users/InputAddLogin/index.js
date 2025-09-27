/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { memo, useEffect, useState } from 'react'
import { Input } from 'antd'
import { fetch } from './services/api'
import { formatMessage } from 'umi'

function InputAddLogin({ onChange: OnChange, disabled, value, blacklist=[] }) {
  const [data, setData] = useState([])
  const [login, setLogin] = useState('')
  const [existing, setExisting] = useState(false)
  
  async function loadData() {
    setData([])
    const result = await fetch()
    setData(result)
  }

  const handleChange = (e) => {
    setLogin(e.target.value)
    setExisting(false)
  }

  const handleCompleteEdit = () => {
    const existing = existingCode(login)
    setExisting(existing)
    if (existing) {
      setLogin('')
      OnChange && OnChange('')
      return
    }
    OnChange && OnChange(login)
  }

  const existingCode = value => data?.find(el => el.Login === value && (
    !Array.isArray(blacklist) || (Array.isArray(blacklist) && !blacklist.includes(value))
  ))

  useEffect(() => {
    setLogin(value)
    loadData()
  }, [value])

  return (
    <>
      <Input disabled={disabled || false} onChange={handleChange} onBlur={handleCompleteEdit} value={login} />
      {existing && 
      <span style={{
        color: '#F04134',
        borderColor: '#F04134',
        width: '100%',
      }}>
        {formatMessage({ id: 'user.login.validation' })}
      </span>}
    </>
  )
}

export default memo(InputAddLogin)
