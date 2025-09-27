import React, { memo } from 'react';
import { DatePicker } from 'antd';
import moment from 'moment';
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils';
import { StaticSelect } from '@/components/StaticSelect';

function DatePickerAndTime({ disabled, value, ...rest }) {

  const getSelectedValue = (value) => {
    if (value) {
      return moment(value).format(getDefaultDateTimeFormat(value));
    }
    return null;
  }


  if (disabled) {
    return (<StaticSelect {...rest} value={getSelectedValue(value)} />)
  }

  return (
    <>
      <DatePicker showTime
        format={getDefaultDateTimeFormat()}
        {...rest}
        value={value ? moment(value) : null}
      />

    </>
  );
}

export default memo(DatePickerAndTime);
