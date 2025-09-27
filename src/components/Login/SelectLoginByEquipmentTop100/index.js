import React, { memo, useEffect, useState } from 'react';
import { Select } from 'antd';
import { formatMessage } from 'umi';
import moment from 'moment';
import { fetch } from './services/api';
import styles from './index.less';
import { standardizationWords } from '@/utils/string';

const { Option } = Select;

function SelectLoginByEquipmentTop100({ onChange, value, disabled, EquipamentoID = null }) {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);

  async function loadData() {
    setData([]);

    setLoading(true);
    if (EquipamentoID !== null) {
      const result = await fetch({ equipmentID: EquipamentoID });

      if (result.length > 0) {
        setData(result);
      }
    }

    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, [EquipamentoID]);

  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({
        id: 'equipment.placeholder.selectLogin',
      })}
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
        <Option key={item.LoginID} value={item.LoginID}>
          <p>{`${item.Nome ? standardizationWords(item.Nome).substring(60, 0) : ''}...`}</p>
          <p>
            logado em: {moment.utc(item.DataLogin).format('L')}{' '}
            {moment.utc(item.DataLogin).format('LTS')}
          </p>{' '}
          horimetro: {item.HorimetroLogin}
        </Option>
      ))}
    </Select>
  );
}

export default memo(SelectLoginByEquipmentTop100);
