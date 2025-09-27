import React, { memo, useEffect, useState } from 'react';
import { InputNumber, Typography } from 'antd';
import { formatMessage } from 'umi';
import { fetch } from './services/api';

const { Text } = Typography;

function InputAddTagNumber({ onChange: OnChange, disabled, value }) {
  const [data, setData] = useState([]);
  const [tagNumber, setTagNumber] = useState('');

  async function loadData() {
    setData([]);
    const result = await fetch();
    setData(result.data);
  }

  useEffect(() => {
    loadData();
  }, []);

  function onChange(value) {
    let tagNumero = '';
    let userId = null;
    const number = data.filter(el => el.TagNumero === value)[0];
    if (number) {
      tagNumero = number.TagNumero;
      userId = null;
    } else {
      tagNumero = '';
      userId = value;
    }

    OnChange(userId);
    setTagNumber(tagNumero);
  }
  return (
    <>
      <InputNumber
        stepsStyle={{ display: 'none' }}
        disabled={disabled || false}
        defaultValue={0}
        min={0}
        parser={value => value.replace(/\D/g, '')}
        onChange={onChange}
        value={value}
      />
      <Text style={{ marginLeft: 5 }} type="secondary">
        {tagNumber ? null : formatMessage({ id: 'equipment.registration.tagNumber.available' })}
      </Text>
    </>
  );
}

export default memo(InputAddTagNumber);
