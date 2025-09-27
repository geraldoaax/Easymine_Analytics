import { Col } from 'antd'

export const List = ({ children, ...props }) => {
  const renderChildren = () => {
    if (children instanceof Array) {
      return children.map((child, index) => <li key={index}>{child}</li>)
    }

    return <li>{children}</li>
  }

  return (
    <Col
      {...props}
      style={{
        border: '1px solid #d9d9d9',
        marginTop: 8,
        borderRadius: 8,
        paddingRight: 24,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
      }}
    >
      <ul>{renderChildren()}</ul>
    </Col>
  )
}
