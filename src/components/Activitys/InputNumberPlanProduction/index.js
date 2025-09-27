import { InputNumber } from 'antd'
import React, { memo } from 'react'
import { formatMessage } from 'umi'

function InputNumberPlanProduction({ onChange, value }) {
  function handleChange(newValue) {
    onChange && onChange(newValue)
  }

  return (
    <>
      <InputNumber
        defaultValue={0}
        decimalSeparator=","
        style={{ width: '100%', minWidth: 200 }}
        onChange={handleChange}
        placeholder={formatMessage({
          id: 'activity.placeholder.plainProduction',
        })}
        value={value}
      />
    </>
  )
}

export default memo(InputNumberPlanProduction)
