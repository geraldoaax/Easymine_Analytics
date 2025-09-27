import React, { memo } from 'react'
import { InputNumber } from 'antd'

function InputGenericNumber({ onChange, value, InputTypeDec = false }) {
  function onComponentChange(newValue) {
    let formattedValue = newValue

    if (InputTypeDec === true && formattedValue) {
      // Permitir apenas números e ponto como separador decimal
      formattedValue = formattedValue.toString().replace(/[^0-9.]/g, '')
    } else if (formattedValue) {
      // Para valores inteiros, manter apenas números
      formattedValue = formattedValue.toString().replace(/[^0-9]/g, '')
    }

    onChange(formattedValue)
  }

  return (
    <InputNumber
      defaultValue={0}
      onChange={onComponentChange}
      min={1}
      style={{ width: '100%' }}
      value={value}
      step={InputTypeDec === true ? 1.01 : 1} // Ajuste do passo para decimais ou inteiros
    />
  )
}

export default memo(InputGenericNumber)
