import React from 'react'
import { Col, Spin, Typography } from 'antd'

const { Text } = Typography

export const StaticSelect = ({ value, onClick, center, loading, dataTestId = "static-select", minSize, style }) => {
  return (
    <Col
      style={{
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#3B3B4D',
        width: '100%',
        padding: 5,
        cursor: onClick ? 'pointer' : 'default',
        textAlign: center ? 'center' : 'left',
        minWidth: minSize ? minSize : undefined,
        ...(style || {})
      }}
      onClick={onClick}
    >
      {React.isValidElement(value) ? value :
        <Text strong style={{ paddingLeft: 10 }} data-test-id={dataTestId} >
          {`${value === null || value === undefined ? '' : value}`}

        </Text>}
    </Col>
  )
}
