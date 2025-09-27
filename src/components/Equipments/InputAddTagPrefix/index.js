/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { memo, useEffect, useState } from 'react';
import { Input } from 'antd';
import { fetch } from './services/api';

function InputAddTagPrefix({ onChange: OnChange, disabled, value }) {
  const [data, setData] = useState([]);
  const [tagPrefix, setTagPrefix] = useState('');

  async function loadData() {
    setData([]);
    const result = await fetch();
    setData(result.data);
  }

  useEffect(() => {
    loadData();
  }, []);

  function onChange(value) {
    let tagPrefixo = '';
    let equipmentId = null;
    const dataFilter = data.filter(el => el.TagPrefixo === value.target.value)[0];
    if (dataFilter) {
      tagPrefixo = dataFilter.TagPrefixo;
      equipmentId = null;
    } else {
      tagPrefixo = '';
      equipmentId = value;
    }

    OnChange(equipmentId);
    setTagPrefix(tagPrefixo);
  }
  return (
    <>
      <Input disabled={disabled || false} onChange={onChange} value={value} />
    </>
  );
}

export default memo(InputAddTagPrefix);
