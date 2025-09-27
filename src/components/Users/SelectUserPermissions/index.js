import React, { memo, useEffect, useState } from 'react';
import { Select } from 'antd';
import styles from './index.less';
// import { formatMessage } from 'umi';
import { fetchPermissionsID } from './services/api';

const { Option } = Select;

function SelectUserPermissions({ onChange, value, disabled }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  async function loadData() {
    setData([]);

    setLoading(true);

    const result = await fetchPermissionsID();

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
        <Option key={item.UsuarioPermissaoID} value={item.UsuarioPermissaoID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  );
}

export default memo(SelectUserPermissions);
