import React from 'react'
import { Col, Typography } from 'antd'

const { Text } = Typography

/**
 * 
 * @param {object} props
 * @param {string | number | React.ReactNode | null | undefined} props.value
 * @param {() => void} [props.onClick]
 * @param {boolean} [props.center]
 * @param {string} [props.dataTestId]
 * @returns {JSX.Element}
 */
export const StaticSelect = ({ value, onClick, center, dataTestId = "static-select" }) => {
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
