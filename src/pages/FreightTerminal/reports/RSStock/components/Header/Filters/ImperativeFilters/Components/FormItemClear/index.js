import React from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Typography } from 'antd'
import styles from './index.less'


/**
 * 
 * @param {object} props
 * @param {JSX.Element} props.children
 * @param {string} props.titleId
 * @param {boolean} [props.hidden]
 * @param {boolean} [props.vertical]
 * @param {boolean} [props.error]
 * 
 * @returns {JSX.Element}
 */
export const FormItemClear = ({
  children,
  titleId,
  hidden = false,
  vertical = false,
  error = false,
}) => {
  if (hidden) return null


  return vertical ? (
    <Row className={styles.filterItemVertical}>
      <Typography style={{ fontSize: 14, paddingBottom: 5 }}>
        {formatMessage({ id: titleId })}
      </Typography>
      {children}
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
        {children}
      </div>
    </Col>
  )
}