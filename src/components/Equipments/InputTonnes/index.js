import React, { memo } from 'react';
import { Input } from 'antd';
import { formatMessage } from 'umi';
import StringMask from 'string-mask';

function InputTonnes({ onChange, value }) {
  function onComponentChange(e) {
    const mask = new StringMask('#.##9,90', { reverse: true });
    const newValue = mask.apply(
      e.target.value
        .toString()
        .replace(/^\D+/g, '')
        .replace('.', '')
        .replace(',', ''),
    );

    onChange(newValue);
  }

  return (
    <>
      <Input
        defaultValue={value}
        style={{ width: '100%' }}
        type="text"
        onChange={onComponentChange}
        // placeholder={formatMessage({ id: 'equipment.Horimeter' })}
        value={value}
      />
    </>
  );
}

export default memo(InputTonnes);
