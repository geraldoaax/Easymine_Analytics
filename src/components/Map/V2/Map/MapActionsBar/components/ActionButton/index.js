import { Button, Tooltip } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { formatMessage } from 'umi'

export const ActionButton = ({
  hintId,
  onClick,
  visible = true,
  Icon,
  ...props
}) => {
  return (
    <Tooltip title={hintId ? formatMessage({ id: hintId }) : undefined}>
      <Button
        shape="circle"
        icon={Icon || <SearchOutlined />}
        onClick={onClick}
        hidden={!visible}
        style={{
          boxShadow: '2px 2px 10px 2px rgba(0,0,0,0.75)',
          marginRight: 10,
          zIndex: 1,
        }}
        {...props}
      />
    </Tooltip>
  )
}
