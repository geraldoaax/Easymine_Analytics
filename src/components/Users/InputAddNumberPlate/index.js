import React, { memo, useEffect, useState } from 'react';
import { InputNumber, Typography } from 'antd';
import { formatMessage } from 'umi';
import { fetch } from './services/api';

const { Text } = Typography;

function InputAddNumberPlate({ onChange: OnChange, disabled, value, blacklist=[] }) {
  const [data, setData] = useState([]);
  const [nameUser, setNameUser] = useState('');
  const [existing, setExisting] = useState(false)
  const [nameUserExist, setNameUserExist] = useState('');


  async function loadData() {
    setData([]);
    const result = await fetch();
    setData(result);
  }

  const handleChange = (e) => {
    setNameUser(e)
    setExisting(false)
  }

  const handleCompleteEdit = () => {
    const existing = existingCode(nameUser)
    setExisting(existing)
    if (existing) {
      const nameUserExist = existing.Nome.substring(0, 10);
      setNameUserExist(nameUserExist)
      setNameUser('')
      OnChange && OnChange('')
      return
    }
    OnChange && OnChange(nameUser)
  }

  const existingCode = value => data?.find(el => 
     el.Chapa === value && (
    !Array.isArray(blacklist) || (Array.isArray(blacklist) && !blacklist.includes(value))
  ))



  useEffect(() => {
    setNameUser(value)
    loadData();
  }, [value]);

  return (
    <>
      <Text strong> {formatMessage({ id: 'user.plate' })} </Text>
      <InputNumber
        disabled={disabled || false}
        defaultValue={0}
        min={0}
        parser={value => value.replace(/\D/g, '')}
        onChange={handleChange}
        onBlur={handleCompleteEdit}
        value={nameUser}
      />
     <Text style={{ marginLeft: 5 }} type="secondary">
        {' '}
        {existing ? nameUserExist : formatMessage({ id: 'user.registration.available' })}{' '}
      </Text>  
      
    </>
  );
}

export default memo(InputAddNumberPlate);
