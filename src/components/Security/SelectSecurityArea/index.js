// #region import do react, antd, dva e uimport React, { memo, useEffect, useState } from 'react';
import React, { useState, memo, useEffect } from 'react'
import { Select } from 'antd'
import _ from 'lodash'
import { formatMessage } from 'umi'

// #endregion

// #region import de api´s
import { fetch } from './services/api'

const { Option } = Select
// #endregion

// #region  component
function SelectClimate({ onChange, value, disabled, initialValue }) {
  // #region Const
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState([])
  // #endregion

  // #region  functions
  async function loadData() {
    setData([])
    setLoading(true)

    const result = await fetch()
    if (_.isArray(result)) {
      setData(result)
    }

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [value])

  return (
    <Select
      defaultValue={initialValue}
      showSearch
      placeholder={formatMessage({
        id: 'securityArea.placeholder.securityAreaOption',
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
        <Option key={item.AreaID} value={item.AreaID}>
          {item.Descricao}
        </Option>
      ))}
    </Select>
  )
}
// #endregion

// #region export component
export default memo(SelectClimate)
// #endregion
