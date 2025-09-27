import React, { memo, useEffect, useState } from 'react'
import { Button, Input } from 'antd'
import { formatMessage } from 'umi'
import StringMask from 'string-mask'
import { fetchHourmeter } from './Service/api'
import { RedoOutlined } from '@ant-design/icons'

function InputNumberHorimetro({ onChange, value, EquipamentoID }) {
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (EquipamentoID) {
      loadData()
    }
  }, [EquipamentoID])

  async function loadData() {
    setLoading(true)
    try {
      const data = await fetchHourmeter({ EquipamentoID })
      if (data?.Horimetro) {
        const { Horimetro } = data
        if (!isNaN(Horimetro)) {
          onChange && onChange(applyMask(Horimetro.toFixed(2)))
        } else {
          onChange && onChange('0,00')
        }
      } else {
        onChange && onChange('0,00')
      }
    } catch (error) {
      console.log('error.InputNumberHorimetro:', error)
    }

    setLoading(false)
  }

  function applyMask(value) {
    const mask = new StringMask('#.##9,90', { reverse: true })
    const newValue = mask.apply(
      value
        .toString()
        .replace(/^\D+/g, '')
        .replace('.', '')
        .replace(',', '')
    )
    return newValue
  }

  function onComponentChange(e) {
    const newValue = applyMask(e.target.value)
    onChange(newValue)
  }

  return (
    <div style={{ width: '100%', flexDirection: 'row' }}>
      <Input
        defaultValue={value}
        style={{ width: '80%' }}
        type="text"
        onChange={onComponentChange}
        placeholder={formatMessage({ id: 'equipment.Horimeter' })}
        value={value}
      />
      {EquipamentoID && (
        <Button
          type="secundary"
          disabled={loading}
          // shape="circle"
          style={{ marginLeft: '3px' }}
          icon={<RedoOutlined />}
          onClick={() => loadData()}
        />
      )}
    </div>
  )
}

export default memo(InputNumberHorimetro)
