import { DatePicker } from 'antd'
import { formatMessage } from 'umi'

export const DatePickerLocale = ({ value, onChange, className }) => {
  const handleChange = value => {
    if (typeof onChange === 'function') {
      onChange(value ? value.utc(true) : null)
    }
  }
  return (
    <>
      <DatePicker
        className={className}
        value={value}
        onChange={handleChange}
        showTime
        format="DD/MM/YYYY HH:mm"
        placeholder={formatMessage({ id: 'date.title' })}
      />
    </>
  )
}
