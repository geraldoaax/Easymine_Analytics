import React, { memo, useEffect, useState } from 'react';
import { InputNumber, Typography } from 'antd';
import { formatMessage } from 'umi';
import { fetch } from './services/api';

const { Text } = Typography;

function InputNumberPlate({ onChange: OnChange, value }) {
  const [data, setData] = useState([]);
  const [nameUser, setNameUser] = useState('');

  async function loadData() {
    setData([]);
    const result = await fetch();
    setData(result);
  }

  useEffect(() => {
    loadData();
  }, []);

  function onChange(value) {
    let name = '';
    let userId = null;
    try {
      if (value) {
        const user = data.filter(el => el.Chapa === value)[0];
        name = user.Nome.substring(0, 10);
        userId = user.UsuarioID;
      } else {
        name = '';
        userId = null;
      }
    } catch (e) {
      name = '';
      userId = null;
    }

    OnChange(userId);
    setNameUser(name);
  }
  return (
    <>
      <Text strong> {formatMessage({ id: 'user.plate' })} </Text>
      <InputNumber
        defaultValue={0}
        min={0}
        parser={value => value.replace(/\D/g, '')}
        onChange={onChange}
        value={value}
      />
      <Text type="secondary"> {nameUser || formatMessage({ id: 'user.name' })} </Text>
    </>
  );
}

export default memo(InputNumberPlate);
