import { Button, Dropdown, Space, Tooltip } from 'antd'
import {
  GatewayOutlined,
  CaretRightOutlined,
  DownOutlined,
} from '@ant-design/icons'
import { formatMessage } from 'umi'
import { useViewMap } from '../../../MapContext'

export const ShapeActionButton = ({
  hintId,
  visible = true,
  Icon,
  shapes,
  ...props
}) => {
  const { updateMapShapes, mapShapes, isLoadingShape } = useViewMap()
  let initialLayerOptionsDefault = [
    {
      label: formatMessage({ id: 'maplayer.default' }),
      key: '0',
    },
  ]
  let initialLayerOptions = []
  let layerOptions = []

  if (shapes) {
    const mappedResult = shapes
      .filter(item => item.Ativo && item.Status && item.URLGeoserver !== '')
      .map(item => ({
        label: item.Descricao,
        key: item.OriginalName,
      }))
    initialLayerOptions = [...initialLayerOptionsDefault, ...mappedResult]
    layerOptions = initialLayerOptions.map(item => {
      return item.key === mapShapes
        ? { ...item, icon: <CaretRightOutlined /> }
        : item
    })
  }

  const handleMenuClick = ({ key }) => {
    localStorage.removeItem('storedGeoJsonSource')
    updateMapShapes(key)
  }

  const menuProps = {
    items: layerOptions.length > 0 ? layerOptions : initialLayerOptionsDefault,
    onClick: handleMenuClick,
    selectable: true,
    defaultSelectedKeys: [mapShapes],
  }

  if (!visible) return null

  return (
    <Tooltip title={hintId ? formatMessage({ id: hintId }) : undefined}>
      <Dropdown menu={menuProps} disabled={isLoadingShape}>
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
            <GatewayOutlined />
            {formatMessage({ id: 'mapshape.label' })}
            <DownOutlined />
          </Space>
        </Button>
      </Dropdown>
    </Tooltip>
  )
}
