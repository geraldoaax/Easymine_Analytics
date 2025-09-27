import React, { memo, useEffect, useState } from 'react';
import { Select } from 'antd';
import styles from './index.less';
// import { formatMessage } from 'umi';
import { fetchCategoryTime } from './services/api';

const { Option } = Select;

function SelectMaintenanceCategoryTimeAll({ onChange, value, disabled }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  async function loadData() {
    setData([]);

    setLoading(true);

    const result = await fetchCategoryTime();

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
      optionFilterProp="children"
      onChange={(idCategoriasTempo) => {
        onChange(data.find(CategoriaTempo => CategoriaTempo.idCategoriasTempo === idCategoriasTempo))
      }}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value?.idCategoriasTempo}
      disabled={disabled}
    >
      {data
        // Filter to show only Failure class time categories
        .filter(item => item.ParentID === 3)
        .map(item => (
          <Option key={item.idCategoriasTempo} value={item.idCategoriasTempo}>
            {item.Descricao}
          </Option>
        ))}
    </Select>
  );
}

export default memo(SelectMaintenanceCategoryTimeAll);
