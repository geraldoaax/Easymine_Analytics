import React, { memo, useEffect, useState } from 'react';
import { Select } from 'antd';
import moment from 'moment';
import styles from './index.less';
// import { formatMessage } from 'umi';
import { fetchOperationTerms } from './services/api';

const { Option } = Select;

function SelectOperationTerms({ onChange, value, disabled }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  async function loadData() {
    setData([]);

    setLoading(true);

    const result = await fetchOperationTerms();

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
        <Option key={item.TurnoVigenciaID} value={item.TurnoVigenciaID}>
          {`${item.Descricao}  |   ${moment(item.DataInicio).format('DD-MM-YYYY HH:mm')} à ${moment(
            item.DataFim,
          ).format('DD-MM-YYYY HH:mm')}`}
        </Option>
      ))}
    </Select>
  );
}

export default memo(SelectOperationTerms);
