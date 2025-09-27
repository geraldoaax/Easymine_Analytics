import { InputNumber } from 'antd'
import { memo } from 'react'

const SelectGenericsNumber = ({ value, onChange, ...props }) => {
  return (
    <div>
      <InputNumber
        onChange={onChange}
        value={value}
        placeholder={'-'}
        style={{
          minWidth: 200,
        }}
        {...props}
      />
    </div>
  )
}

export const ReportSelectGenericsNumber = memo(
  ({ value, onChange, ...props }) => {
    return <SelectGenericsNumber value={value} onChange={onChange} {...props} />
  }
)
