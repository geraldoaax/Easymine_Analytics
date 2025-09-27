import React, { cloneElement, isValidElement, useMemo } from 'react'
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

export function OptionalFilterItem({
  children,
  context,
  name,
  vertical,
  hidden = false,
}) {
  if (hidden) return null

  const options = _.get(context, 'optionalFilterOptions')

  if (!_.isArray(options)) {
    throw new Error(
      'optionalFilterOptions must be an array and need to be provided in context'
    )
  }

  const option = _.find(options, item => item.name === name)

  if (!option) {
    throw new Error(`name "${name}" not found in optionalFilterOptions`)
  }

  const value = _.get(option, 'value')
  const onChange = _.get(option, 'onChange', () => {})
  const data = _.get(option, 'data', [])
  const titleId = _.get(option, 'titleId', name)

  const label = useMemo(() => {
    if (_.isArray(titleId))
      return titleId.map(id => formatMessage({ id })).join(' ')
    return formatMessage({ id: titleId })
  }, [titleId])

  const child = replaceElement(children, children, {
    ...children.props,
    value,
    onChange,
    options: data,
    name,
  })

  return vertical ? (
    <div className={styles.filterItemVertical}>
      <Typography style={{ fontSize: 14, paddingBottom: 5 }}>
        {label}
      </Typography>
      <Space>{child}</Space>
    </div>
  ) : (
    <div className={styles.filterItemHorizontal}>
      <Typography style={{ fontSize: 14, paddingBottom: 5 }}>
        {label}
      </Typography>
      <Space>{child}</Space>
    </div>
  )
}

export function OptionalFilterForm({ children, context, vertical }) {
  const childrenList = !_.isArray(children) ? [children] : children
  const elements = childrenList.map(child =>
    replaceElement(child, child, {
      ...child.props,
      context,
      vertical,
      name: child.props.name,
    })
  )

  return vertical ? (
    <div className={styles.containerVertical}>{elements}</div>
  ) : (
    <div className={styles.containerHorizontal}>{elements}</div>
  )

  // return vertical ? <Col>{elements}</Col> : <Row>{elements}</Row>
}
