import React, { memo, useEffect, useState } from 'react';
import { Select } from 'antd';
import { formatMessage } from 'umi';
import styles from './index.less';
import { fetchEquipmentsBrand } from './services/api';

const { Option } = Select;

function SelectEquipmentsBrand({ onChange, value, disabled }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  async function loadData() {
    setData([]);

    setLoading(true);

    const result = await fetchEquipmentsBrand();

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
      placeholder={formatMessage({ id: 'equipment.select.brand' })}
      size="default"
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
        <Option key={item.EquipamentoMarcaID} value={item.EquipamentoMarcaID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  );
}

export default memo(SelectEquipmentsBrand);
