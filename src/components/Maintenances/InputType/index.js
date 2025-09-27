import React, { memo } from 'react';
import { Select } from 'antd';
// import { formatMessage } from 'umi';
import styles from './index.less';

const { Option } = Select;

function InputType({ onChange, value, disabled }) {
  return (
    <Select
      className={styles.inputStyle}
      showSearch
      placeholder="Selecione uma opção"
      size="default"
      optionFilterProp="children"
      onChange={onChange}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      value={value}
      disabled={disabled}
    >
      <Option value={1}>Manual</Option>
    </Select>
  );
}

export default memo(InputType);
