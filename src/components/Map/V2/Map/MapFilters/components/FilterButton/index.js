import { Button, Dropdown, Space, Tooltip } from 'antd'
import {
  CaretRightOutlined,
  DownOutlined,
  FilterFilled,
  FilterOutlined,
} from '@ant-design/icons'
import { formatMessage } from 'umi'
import { useEffect, useState } from 'react'
// import './index.less'

export const FilterButton = ({
  hintId,
  titleId,
  onClick,
  options,
  propertyName,
  visible = true,
  selectedKey,
  ...props
}) => {
  const [filterOptions, setFilterOptions] = useState([])

  useEffect(() => {
    const filterOptions = _.orderBy(options[propertyName], ['label'], ['asc'])
    if (!_.isArray(filterOptions)) return

    const newFilterOptions = filterOptions.map(({ value, label }) => ({
      label,
      key: value,
    }))

    const newFilterOptionsAll = [
      {
        label: formatMessage({ id: 'mapFilter.all' }),
        key: '-1',
      },
      ...newFilterOptions,
    ].map(item => {
      return item.key === selectedKey
        ? { ...item, icon: <CaretRightOutlined /> }
        : item
    })

    setFilterOptions(newFilterOptionsAll)
  }, [options, selectedKey])

  const handleMenuClick = ({ key }) => {
    onClick && onClick(key)
    setFilterOptions(prev => {
      return prev.map(option => {
        if (option.key === key) {
          return {
            ...option,
            icon: <CaretRightOutlined />,
          }
        }
        return {
          ...option,
          icon: undefined,
        }
      })
    })
  }

  const menuProps = {
    items: filterOptions,
    onClick: handleMenuClick,
    selectable: true,
    defaultSelectedKeys: [selectedKey],
    style: {
      maxHeight: 300,
      overflowY: 'auto',
      zIndex: 1,
    },
  }

  if (!visible) return null

  return (
    <Tooltip title={hintId ? formatMessage({ id: hintId }) : undefined}>
      <Dropdown menu={menuProps}>
        <Button
          shape="round"
          style={{
            boxShadow: '2px 2px 10px 2px rgba(0,0,0,0.75)',
            marginRight: 10,
            paddingLeft: 15,
            paddingRight: 15,
            zIndex: 1,
          }}
          {...props}
        >
          <Space>
            {selectedKey === '-1' ? <FilterOutlined /> : <FilterFilled />}

            {selectedKey === '-1'
              ? titleId
                ? formatMessage({ id: titleId })
                : ''
              : options[propertyName]?.filter(
                  item => Number(item.value) === Number(selectedKey)
                )[0]?.label}
            <DownOutlined />
          </Space>
        </Button>
      </Dropdown>
    </Tooltip>
  )
}
