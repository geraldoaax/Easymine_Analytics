import React, { memo } from 'react'
import { Select } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'

const { Option } = Select

function SelectYesOrConclude({ onChange, value, disabled, ...rest }) {
  const dataTestId = rest['data-test-id'] || 'select-yes-or-conclude'

  const handleChange = val => {
    if (onChange) {
      // Converte o valor para número (1 para true/Ativo, 2 para false/Concluída)
      const numericValue = val === true ? 1 : 2
      onChange(numericValue)
    }
  }

  // Converte o valor de volta para boolean para o Select entender
  const selectValue = value === 1 ? true : value === 2 ? false : undefined

  return (
    <Select
      data-test-id={dataTestId}
      className={styles.inputStyle}
      showSearch
      placeholder={formatMessage({ id: 'general.option.description' })}
      size="default"
      optionFilterProp="children"
      onChange={handleChange}
      filterOption={(input, option) =>
        option.props.children
          .toString()
          .toLowerCase()
          .indexOf(input.toString().toLowerCase()) >= 0
      }
      value={selectValue}
      disabled={disabled}
    >
      <Option value={true}>
        {formatMessage({ id: 'stack.select.Active' })}
      </Option>
      <Option value={false}>
        {formatMessage({
          id: 'stack.select.Conclude',
        })}
      </Option>
    </Select>
  )
}

export default memo(SelectYesOrConclude)
