import React from 'react'
import { formatMessage } from 'umi'
import { Typography } from 'antd'

export const Title = ({ id }) => {
  return (
    <Typography.Title level={3}>
      {formatMessage({
        id,
      })}
    </Typography.Title>
  )
}
