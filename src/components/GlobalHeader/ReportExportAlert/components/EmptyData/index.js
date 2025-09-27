import React from 'react'
import { Row, Col, Card, Typography } from 'antd'
import { formatMessage } from 'umi'

const { Text } = Typography

export const EmptyData = () => {
  return (
    <Row justify="center">
      <Col>
        <Card>
          <Text type="warning">
            {formatMessage({ id: 'report.no.data.title' })}
          </Text>
        </Card>
      </Col>
    </Row>
  )
}
