import React from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Collapse, Typography } from 'antd'
import styles from './index.less'

const { Panel } = Collapse

export const Collapsable = ({ key, titleId, children, open = false }) => {
  return (
    <div className={styles.Margin}>
      <Row className={styles.Collapse}>
        <Collapse
          ghost={['true']}
          defaultActiveKey={[open ? 'Data' : null]}
          data-test-id={`collapse-${key}`}
        >
          <Panel
            data-test-id={`panel-${key}`}
            header={
              <Typography style={{ fontSize: 14, color: '#909090' }}>
                {formatMessage({
                  id: titleId,
                })}
              </Typography>
            }
            key={'Data'}
            className={styles.Panel}
          >
            {children}
          </Panel>
        </Collapse>
      </Row>
    </div>
  )
}
