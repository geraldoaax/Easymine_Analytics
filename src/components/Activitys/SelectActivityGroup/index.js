import React, { memo, useEffect, useState } from 'react';
import { Select } from 'antd';
import styles from './index.less';
import { formatMessage } from 'umi';
import { fetch } from './services/api';

const { Option } = Select;

function SelectActivityGroup({ onChange, value, disabled }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  async function loadData() {
    setData([]);

    setLoading(true);

    const result = await fetch();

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
      placeholder={formatMessage({
        id: 'activity.placeholder.selectActivityGroup',
      })}
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      loading={loading}
      value={value}
      disabled={disabled}
      allowClear = {true}
    >
      {data.map(item => (
        <Option key={item.FrenteLocalGrupoID} value={item.FrenteLocalGrupoID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  );
}

export default memo(SelectActivityGroup);
