import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { DatePicker } from 'antd'
import { formatMessage } from 'umi'

export const DatePickerLocaleEx = ({
  value,
  onChange,
  outputFormat,
  ...props
}) => {
  const handleChange = value => {
    if (typeof onChange === 'function') {
      const _outputFormat = outputFormat || getDefaultDateTimeFormat()

      onChange(value ? value.utc(true).format(_outputFormat) : null)
    }
  }
  return (
    <>
      <DatePicker
        value={value}
        onChange={handleChange}
        placeholder={formatMessage({ id: 'date.title' })}
        {...props}
      />
    </>
  )
}
