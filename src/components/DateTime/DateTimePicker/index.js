import React from 'react'
import { formatMessage } from 'umi'
import { DatePicker as InternalDatePicker } from 'antd'
import { getDefaultDateFormat, getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import moment, { MomentInput } from 'moment';
import { StaticSelect } from '@/components/Selects/StaticSelect';



/**
 * 
 * @param props
 * @param {MomentInput} props.value
 * @param {(value: MomentInput | null, dateString: string) => void} [props.onChange]
 * @param {boolean} [props.disabled]
 * @param {boolean} [props.loading]
 * @param {string} [props.className]
 * @param {string} [props.placeholderId]
 * @param {string} [props.dataTestId]
 * @param {boolean} [props.showTime]
 * @returns {JSX.Element} 
 */
export const DatePicker = ({
  value,
  onChange,
  disabled,
  className,
  showTime,
  placeholderId,
  'data-test-id': dataTestId,
}) => {
  const DateFormat = showTime ? getDefaultDateTimeFormat() : getDefaultDateFormat()


  if (disabled) return <StaticSelect
    value={moment(value).format(DateFormat)}
  />

  return (
    <InternalDatePicker
      data-test-id={dataTestId}
      className={className}
      format={DateFormat}
      showTime={showTime}
      placeholder={placeholderId ? formatMessage({ id: placeholderId }) : ''}
      value={value === undefined || value === null ? value : moment(value)}
      disabled={disabled}
      onChange={onChange}
      style={{ width: '100%' }}
    />
  )
}
