import { Col, Row, Typography } from 'antd'
import _ from 'lodash'
import React, { cloneElement, isValidElement } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'

function replaceElement(element, replacement, props) {
  if (!isValidElement(element)) return replacement

  return cloneElement(
    element,
    typeof props === 'function' ? props(element.props || {}) : props
  )
}

export function ImperativeFilterItem({
  children,
  context,
  name,
  vertical,
  hidden = false,
  useCustomOnChange = false,
}) {
  if (hidden) return null

  const error = _.get(context, `imperativeFilterErrorFields[${name}]`, null)
  const ResetErrorFields = _.get(context, 'ResetErrorFields', () => {})
  const options = _.get(context, 'imperativeFilterOptions')
  const loading = _.get(context, 'loading')

  if (!_.isArray(options)) {
    throw new Error(
      'imperativeFilterOptions must be an array and need to be provided in context'
    )
  }

  const option = _.find(options, item => item.name === name)

  if (!option) {
    throw new Error(`name "${name}" not found in imperativeFilterOptions`)
  }

  const value = _.get(option, 'value')
  const onChange = _.get(option, 'onChange', () => {})
  const titleId = _.get(option, 'titleId', name)

  const handleOnChange = (...values) => {
    ResetErrorFields()
    if (useCustomOnChange)
      return children.props?.onChange && children.props?.onChange(...values)
    onChange(...values)
  }

  const child = replaceElement(children, children, {
    ...children.props,
    value,
    // onChange: useCustomOnChange ? children.props?.onChange : onChange,
    onChange: handleOnChange,
    loading,
    name,
  })

  return vertical ? (
    <Row className={styles.filterItemVertical}>
      <Typography style={{ fontSize: 14, paddingBottom: 5 }}>
        {formatMessage({ id: titleId })}
      </Typography>
      {child}
    </Row>
  ) : (
    <Col className={styles.filterItemHorizontal}>
      <Typography
        style={{
          fontSize: 14,
          paddingBottom: 5,
        }}
      >
        {formatMessage({ id: titleId })}
      </Typography>
      {error && (
        <Typography
          style={{
            fontSize: 14,
            paddingBottom: 2,
            paddingBottom: 2,
            color: 'white',
            backgroundColor: 'red',
            textAlign: 'center',
            verticalAlign: 'center',
          }}
        >
          {formatMessage({ id: 'expressions.required' })}
        </Typography>
      )}

      <div
        style={{
          borderWidth: 1,
          borderStyle: error ? 'solid' : 'none',
          borderColor: 'red',
        }}
      >
        {child}
      </div>
    </Col>
  )
}

export function ImperativeFilterForm({ children, context, vertical }) {
  const childrenList = !_.isArray(children) ? [children] : children
  const elements = childrenList.map(child =>
    replaceElement(child, child, {
      ...child.props,
      context,
      vertical,
      name: child.props.name,
    })
  )

  return vertical ? <Col>{elements}</Col> : <Row>{elements}</Row>
}
