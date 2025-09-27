import { Button, Dropdown, Space, Tooltip } from 'antd'
import {
  BlockOutlined,
  CaretRightOutlined,
  DownOutlined,
} from '@ant-design/icons'
import { formatMessage } from 'umi'
import { useViewMap } from '../../../MapContext'
import { useMemo } from 'react'

const initialLayerOptions = [
  {
    label: formatMessage({ id: 'maplayer.default' }),
    key: '0',
  },
  // {
  //   label: formatMessage({ id: 'maplayer.fuel.locals' }),
  //   key: '1',
  // },
  {
    label: formatMessage({ id: 'maplayer.source.destiny' }),
    key: '2',
  },
  {
    label: formatMessage({ id: 'maplayer.security.area' }),
    key: '3',
  },
  {
    label: formatMessage({ id: 'maplayer.virtual.fence' }),
    key: '4',
  },
  {
    label: formatMessage({ id: 'maplayer.destiny' }),
    key: '5',
  },
  {
    label: formatMessage({ id: 'maplayer.source' }),
    key: '6',
  },
  {
    label: formatMessage({ id: 'maplayer.freight-terminal-area' }),
    key: '7',
  },
]

export const LayerActionButton = ({
  hintId,
  visible = true,
  Icon,
  ...props
}) => {
  const { updateMapLayer, mapLayer } = useViewMap()

  const layerOptions = useMemo(
    () =>
      initialLayerOptions.map(item => {
        return item.key === mapLayer
          ? { ...item, icon: <CaretRightOutlined /> }
          : item
      }),
    [mapLayer]
  )

  const handleMenuClick = ({ key }) => {
    updateMapLayer(key)
  }

  const menuProps = {
    items: layerOptions,
    onClick: handleMenuClick,
    selectable: true,
    defaultSelectedKeys: [mapLayer],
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
            <BlockOutlined />
            {formatMessage({ id: 'maplayer.label' })}
            <DownOutlined />
          </Space>
        </Button>
      </Dropdown>
    </Tooltip>
  )
}
