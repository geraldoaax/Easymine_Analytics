import { Button, Dropdown, Space, Tooltip } from 'antd'
import {
  DownOutlined,
  PicLeftOutlined,
  ToolTwoTone,
  WarningTwoTone,
} from '@ant-design/icons'
import { formatMessage } from 'umi'

const initialLegendOptions = [
  {
    label: formatMessage({ id: 'mapEquipment.legend.maintenance' }),
    key: '0',
    icon: <ToolTwoTone twoToneColor="#9b2a23" />,
  },
  {
    label: formatMessage({ id: 'mapEquipment.legend.idle' }),
    key: '1',
    icon: <WarningTwoTone twoToneColor="#fcaf16" />,
  },
]

export const LegendActionButton = ({
  hintId,
  onClick,
  visible = true,
  Icon,
  ...props
}) => {
  const menuProps = {
    items: initialLegendOptions,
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
            <PicLeftOutlined />
            {formatMessage({ id: 'mapEquipment.legend.label' })}
            <DownOutlined />
          </Space>
        </Button>
      </Dropdown>
    </Tooltip>
  )
}
