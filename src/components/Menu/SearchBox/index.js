import React from 'react'
import { AutoComplete } from 'antd'
import { formatMessage } from 'umi'

export const SearchBox = ({ data, onSearch, onSelect, value }) => {
  return (
    <AutoComplete
      allowClear
      showSearch
      options={data}
      value={value}
      style={{
        width: 200,
      }}
      onSelect={item => {
        onSearch && onSearch(_.get(item, '[0]'))
        onSelect && onSelect(_.get(item, '[1]'))
      }}
      onSearch={label => {
        onSearch && onSearch(label)
      }}
      placeholder={formatMessage({ id: 'button.Filter' })}
    />
  )
}
