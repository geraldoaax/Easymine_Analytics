import { QuestionCircleOutlined } from '@ant-design/icons'
import { Tooltip } from 'antd'
import React from 'react'

function HintIcon({
  onClick,
  description = '',
  size = 16,
  style,
  placement = 'topLeft',
}) {
  return (
    <Tooltip
      placement={placement}
      title={description}
      overlayStyle={{ maxWidth: '500px' }}
    >
      <QuestionCircleOutlined
        onClick={onClick}
        style={{
          fontSize: size,
          marginLeft: 10,
          marginRight: 10,
          color: '#44d1dd',
          ...style,
        }}
      />
    </Tooltip>
  )
}

export default HintIcon
