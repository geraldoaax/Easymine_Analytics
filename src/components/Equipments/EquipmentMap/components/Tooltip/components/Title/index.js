import { Row, Typography } from 'antd'

const { Text } = Typography

const isTextOrNumber = value =>
  typeof value === 'string' || typeof value === 'number'

export const Title = ({
  children,
  formatter,
  defaultValue,
  visible = true,
  ...props
}) => {
  const renderValue = () => {
    let value = children
    if (typeof formatter === 'function') {
      value = formatter(children, defaultValue)
    }

    if (value === null || value === undefined) {
      return isTextOrNumber(defaultValue) ? (
        <Text type="primary" strong>
          {defaultValue}
        </Text>
      ) : (
        defaultValue
      )
    }

    return isTextOrNumber(value) ? (
      <Text type="primary" strong>
        {value}
      </Text>
    ) : (
      value
    )
  }

  if (!visible) return null

  return (
    <Row
      {...props}
      style={{
        marginBottom: 8,
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      {renderValue()}
    </Row>
  )
}
