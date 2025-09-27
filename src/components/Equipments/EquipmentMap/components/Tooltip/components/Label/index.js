import { Row, Typography } from 'antd'
import { formatMessage } from 'umi'

const { Text } = Typography

const isTextOrNumber = value =>
  typeof value === 'string' || typeof value === 'number'

export const Label = ({
  children,
  labelId,
  formatter,
  defaultValue = '',
  visible = true,
  isTitle = false,
  ...props
}) => {
  const renderValue = () => {
    let value = children
    if (typeof formatter === 'function') {
      value = formatter(children, defaultValue)
    }

    if (value === null || value === undefined) {
      return isTextOrNumber(defaultValue) ? (
        <Text type={isTitle ? 'primary' : 'secondary'} strong={isTitle}>
          {defaultValue}
        </Text>
      ) : (
        defaultValue
      )
    }

    return isTextOrNumber(value) ? (
      <Text type={isTitle ? 'primary' : 'secondary'} strong={isTitle}>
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
        justifyContent: 'space-between',
      }}
    >
      {!!labelId && (
        <Text strong style={{ marginRight: 8, fontSize: 16 }}>
          {formatMessage({ id: labelId })}:
        </Text>
      )}
      {renderValue()}
    </Row>
  )
}
