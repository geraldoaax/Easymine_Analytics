import { Button, Dropdown, Space, Tooltip } from 'antd'
import {
  BgColorsOutlined,
  CaretRightOutlined,
  DownOutlined,
} from '@ant-design/icons'
import { formatMessage } from 'umi'
import { useEffect, useState } from 'react'
import { useViewMap } from '../../../MapContext'
import { mapStyles } from '../../../Constants'
import { useParameter } from '@/Hooks/useParameter'

export const initialLayerOptions = [
  {
    label: formatMessage({ id: 'geoprocess.mapLayer.satellite' }),
    key: '0',
  },
  {
    label: formatMessage({ id: 'geoprocess.mapLayer.light' }),
    key: '1',
  },
  {
    label: formatMessage({ id: 'geoprocess.mapLayer.dark' }),
    key: '2',
  },
  {
    label: formatMessage({ id: 'geoprocess.mapLayer.outdoors' }),
    key: '3',
  },
  {
    label: formatMessage({ id: 'geoprocess.mapLayer.satellite.streets' }),
    key: '4',
  },
  {
    label: formatMessage({ id: 'geoprocess.mapLayer.navigation.day' }),
    key: '5',
  },
  {
    label: formatMessage({ id: 'geoprocess.mapLayer.navigation.night' }),
    key: '6',
  },
  {
    label: formatMessage({ id: 'geoprocess.mapLayer.ortofoto' }),
    key: '7',
  },
  {
    label: formatMessage({ id: 'geoprocess.mapLayer.empty' }),
    key: '-1',
  },
]

// const ALT_EMPTY_MAP_STYLE = {
//   version: 8,
//   sources: {},
//   layers: [
//     {
//       id: 'background',
//       type: 'background',
//       paint: {
//         'background-color': '#000',
//         'background-opacity': 1,
//       },
//     },
//   ],
// }

export const StyleActionButton = ({
  hintId,
  onClick,
  visible = true,
  Icon,
  ...props
}) => {
  const { updateMapStyle, mapStyle } = useViewMap()
  const ortofotoUrl = useParameter(109, '')

  const selectedKey = mapStyle.key

  const initialMenuLayerOptions = initialLayerOptions.map(item => {
    return selectedKey === item.key
      ? {
        ...item,
        icon: <CaretRightOutlined />,
      }
      : item
  })

  const [layerOptions, setLayerOptions] = useState(initialMenuLayerOptions)

  const changeStyle = key => {
    const layer = mapStyles[key]

    if (key === '7') {
      return updateMapStyle({ layer: ortofotoUrl, key })
    }

    updateMapStyle({ layer, key })
  }

  const handleMenuClick = ({ key }) => {
    changeStyle(key)
    onClick && onClick(key)
    setLayerOptions(prev => {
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
    items: layerOptions,
    onClick: handleMenuClick,
    selectable: true,
    defaultSelectedKeys: [selectedKey],
  }


  useEffect(() => {
    if (mapStyle.key === '7' && mapStyle.layer !== ortofotoUrl) {
      changeStyle('7')
    }
  }, [ortofotoUrl, mapStyle])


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
            <BgColorsOutlined />
            {formatMessage({ id: 'geoprocess.style.label' })}
            <DownOutlined />
          </Space>
        </Button>
      </Dropdown>
    </Tooltip>
  )
}
