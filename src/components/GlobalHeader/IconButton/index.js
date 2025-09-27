import { Badge, Tooltip } from 'antd'
import React from 'react'

// import { Container } from './styles';

function IconButton({
  title,
  Icon,
  onClick,
  count,
  overflowCount,
  badgeColor = '#FF4D4F',
}) {
  return (
    <Tooltip title={title}>
      <Badge
        size="small"
        onClick={onClick}
        count={count}
        overflowCount={overflowCount}
        color={badgeColor}
      >
        {Icon}
      </Badge>
    </Tooltip>
  )
}

export default IconButton
