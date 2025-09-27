/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { memo, useEffect, useState } from 'react';
import { Input } from 'antd';
import { fetch } from './services/api';

function InputDescriptionValidityOfShifts({ onChange: OnChange, disabled, value }) {
  const [data, setData] = useState([]);
  const [description, setDescription] = useState('');

  async function loadData() {
    setData([]);
    const result = await fetch();
    setData(result);
  }

  useEffect(() => {
    loadData();
  }, []);

  function onChange(value) {
    let validityDescription = '';
    let TurnoVigenciaID = null;
    const dataFilter = data.filter(el => el.Descricao === value.target.value)[0];
    if (dataFilter) {
      validityDescription = dataFilter.Descricao;
      TurnoVigenciaID = null;
    } else {
      validityDescription = '';
      TurnoVigenciaID = value;
    }
    OnChange(TurnoVigenciaID);
    setDescription(validityDescription);
  }
  return (
    <>
      <Input disabled={disabled || false} onChange={onChange} value={value} />
    </>
  );
}

export default memo(InputDescriptionValidityOfShifts);
