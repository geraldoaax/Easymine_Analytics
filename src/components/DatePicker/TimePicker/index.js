import React from 'react';
import { TimePicker as TimePickerInternal } from 'antd';
import moment from 'moment';
import { StaticSelect } from '@/components/StaticSelect';

function TimePicker({ disabled, value, ...rest }) {

  const getSelectedValue = (value) => {
    if (value) {
      return moment(value).format('HH:mm:ss');
    }
    return null;
  }

  if (disabled) {
    return (<StaticSelect {...rest} value={getSelectedValue(value)} />)
  }

  return (
    <>
      <TimePickerInternal
        {...rest}
        value={value ? moment(value) : null}
      />

    </>
  );
}

export default TimePicker;
