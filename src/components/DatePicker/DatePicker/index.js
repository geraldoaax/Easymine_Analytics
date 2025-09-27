import React from 'react'
import { DatePicker as InternalDatePicker } from 'antd'
import { formatMessage } from 'umi'
import { getDefaultDateFormat } from '@/utils/report/tableUtils'

export const DatePicker = ({
  value,
  onChange,
  disabled,
  loading,
  className,
  placeholderId = 'date.start.placeholder',
  dataTestId = 'select-date',
}) => {
  const DateFormat = getDefaultDateFormat()

  return (
    <InternalDatePicker
      data-test-id={dataTestId}
      className={className}
      format={DateFormat}
      showTime={false}
      placeholder={formatMessage({ id: placeholderId })}
      value={value}
      disabled={disabled}
      loading={loading}
      onChange={onChange}
    />
  )
}
