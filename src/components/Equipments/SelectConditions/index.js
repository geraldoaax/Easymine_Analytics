import React, { memo, useEffect, useState } from 'react';
import { Select } from 'antd';
import { formatMessage } from 'umi';
import styles from './index.less';
import { fetchConditions } from './services/api';

const { Option } = Select;

function SelectConditions({ onChange, value, disabled }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  async function loadData() {
    setData([]);

    setLoading(true);

    const result = await fetchConditions();

    if (result.length > 0) {
      setData(result);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, [value]);

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      size="default"
      placeholder={formatMessage({ id: 'equipment.select.conditions' })}
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
    >
      {data.map(item => (
        <Option key={item.CondicaoID} value={item.CondicaoID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  );
}

export default memo(SelectConditions);
