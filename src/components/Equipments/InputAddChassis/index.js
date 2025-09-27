/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { memo, useEffect, useState } from 'react'
import { Input } from 'antd'
import { fetch } from './services/api'
import { formatMessage } from 'umi'

function InputAddChassis({ onChange: OnChange, disabled, value, blacklist=[] }) {
  const [data, setData] = useState([])
  const [chassis, setChassis] = useState('')
  const [existing, setExisting] = useState(false)



  async function loadData() {
    setData([])
    const result = await fetch()
    if (result && result) {
      setData(result)
    }
  }

  const handleChange = e => {
    setChassis(e.target.value)
    setExisting(false)
  }

  const handleCompleteEdit = () => {
    const existing = existingCode(chassis)
    setExisting(existing)
    if (existing) {
      setChassis('')
      OnChange && OnChange('')
      return
    }
    OnChange && OnChange(chassis)
  }

  const existingCode = value => data?.find(el => el.Chassis === value && (
    !Array.isArray(blacklist) || (Array.isArray(blacklist) && !blacklist.includes(value))
  ))

  useEffect(() => {
    setChassis(value)
    loadData()
  }, [value])

  
  return (
    <>
      <Input
        disabled={disabled || false}
        onChange={handleChange}
        onBlur={handleCompleteEdit}
        value={chassis}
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
            id: 'equipment.registration.chassis.unavailable',
          })}
        </span>
      )}
    </>
  )
}

export default memo(InputAddChassis)
