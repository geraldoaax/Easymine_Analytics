import React, { cloneElement, isValidElement } from 'react'
import { Col, Row, Typography, Space, Button } from 'antd'
import { formatMessage } from 'umi'
import { CheckOutlined, DeleteOutlined } from '@ant-design/icons'
import styles from './index.less'

function replaceElement(element, replacement, props) {
  if (!isValidElement(element)) return replacement

  return cloneElement(
    element,
    typeof props === 'function' ? props(element.props || {}) : props
  )
}

export function FilterItem({
  children,
  appcontext,
  name,
  vertical,
  textId,
  hidden = false,
}) {
  if (hidden) return null
  function captalize(str) {
    return str.length > 0 ? str.charAt(0).toUpperCase() + str.slice(1) : ''
  }

  const child = replaceElement(children, children, {
    ...children.props,
    value: appcontext[name],
    onChange: appcontext[`set${captalize(name)}`],
  })

  return !vertical ? (
    <Row style={{ paddingBottom: 15 }}>
      <Typography
        style={{ fontSize: 18, fontWeight: 'bold', paddingBottom: 5 }}
      >
        {formatMessage({ id: textId })}
      </Typography>
      {child}
    </Row>
  ) : (
    <Col style={{ paddingLeft: 15 }}>
      <Typography
        style={{ fontSize: 18, fontWeight: 'bold', paddingBottom: 5 }}
      >
        {formatMessage({ id: textId })}
      </Typography>
      {child}
    </Col>
  )
}

export function FilterFooter({ onReset, onSubmit }) {
  return (
    <Space style={{ paddingTop: 10 }}>
      <Button
        type="primary"
        size="large"
        onClick={onSubmit}
        icon={<CheckOutlined />}
      >
        {formatMessage({ id: 'geoprocess.buttom.Apply' })}
      </Button>
      <Button size="large" onClick={onReset} icon={<DeleteOutlined />}>
        {formatMessage({ id: 'geoprocess.buttom.Reset' })}
      </Button>
    </Space>
  )
}

export function FilterForm({ children, appcontext, vertical }) {
  const childrenList = !_.isArray(children) ? [children] : children
  const elements = childrenList.map(child =>
    replaceElement(child, child, {
      ...child.props,
      appcontext,
      vertical,
      key: child.props.name,
    })
  )

  return vertical ? <Col>{elements}</Col> : <Row>{elements}</Row>
}
