/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { memo, useEffect, useState } from 'react'
import { Input } from 'antd'
import { fetch } from './services/api'
import { formatMessage } from 'umi'

function InputAddPlate({ onChange: OnChange, disabled, value, blacklist=[] }) {
  const [data, setData] = useState([])
  const [plate, setPlate] = useState('')
  const [existing, setExisting] = useState(false)


  async function loadData() {
    setData([])
    const result = await fetch()
    setData(result)
  }

  const handleChange = (e) => {
    setPlate(e.target.value)
    setExisting(false)
  }

  const handleCompleteEdit = () => {
    const existing = existingCode(plate)
    setExisting(existing)
    if (existing) {
      setPlate('')
      OnChange && OnChange('')
      return
    }
    OnChange && OnChange(plate)
  }

  const existingCode = value => data?.find(el => el.Placa === value && (
    !Array.isArray(blacklist) || (Array.isArray(blacklist) && !blacklist.includes(value))
  ))

  useEffect(() => {
    setPlate(value)
    loadData()
  }, [value])

  return (
    <>
    <Input disabled={disabled || false} onChange={handleChange} onBlur={handleCompleteEdit} value={plate} />
      {existing && 
      <span style={{
        color: '#F04134',
        borderColor: '#F04134',
        width: '100%',
      }}>
        {formatMessage({
                      id: 'equipment.registration.plate.unavailable',
                    })}
      </span>}
    </>
  )
}

export default memo(InputAddPlate)
