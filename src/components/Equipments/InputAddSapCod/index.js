/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { memo, useEffect, useState } from 'react'
import { Input } from 'antd'
import { fetch } from './services/api'
import { formatMessage } from 'umi'

function InputAddSapCod({ onChange: OnChange, disabled, value, blacklist=[] }) {
  const [data, setData] = useState([])
  const [sapCod, setSapCod] = useState('')
  const [existing, setExisting] = useState(false)

  async function loadData() {
    setData([])
    const result = await fetch()
    if (result) setData(result)
  }

  const handleChange = e => {
    setSapCod(e.target.value)
    setExisting(false)
  }

  const handleCompleteEdit = () => {
    const existing = existingCode(sapCod)
    setExisting(existing)
    if (existing) {
      setSapCod('')
      OnChange && OnChange('')
      return
    }
    OnChange && OnChange(sapCod)
  }

  const existingCode = value => data?.find(el => el.CodSAP === value && (
    !Array.isArray(blacklist) || (Array.isArray(blacklist) && !blacklist.includes(value))
  ))

  useEffect(() => {
    setSapCod(value)
    loadData()
  }, [value])

  return (
    <>
      <Input
        disabled={disabled || false}
        onChange={handleChange}
        onBlur={handleCompleteEdit}
        value={sapCod}
      />
      {existing && (
        <span
          style={{
            color: '#F04134',
            borderColor: '#F04134',
            width: '100%',
          }}
        >
          {formatMessage({
            id: 'equipment.registration.codSap.unavailable',
          })}
        </span>
      )}
    </>
  )
}

export default memo(InputAddSapCod)
