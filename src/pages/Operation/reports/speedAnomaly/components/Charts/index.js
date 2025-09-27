/* eslint-disable react/react-in-jsx-scope */
// #region import do react, antd, dva e umi
import { memo } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, PageHeader, Tabs, Card } from 'antd'

import styles from './index.less'
import LineChart from './LineChart/LineChart'

//#region  P&D
import { Collapse, Select, Typography } from 'antd'
import { SettingOutlined } from '@ant-design/icons'

const { Panel } = Collapse
//#endregion

const { TabPane } = Tabs

function Charts() {
  return (
    <div style={{ width: '100%' }}>
      <Row className={styles.Collapse}>
        <Collapse ghost={['true']} defaultActiveKey={['Charts']}>
          <Panel
            header={
              <Typography style={{ fontSize: 14, color: '#909090' }}>
                Gráficos
              </Typography>
            }
            key="Charts"
          >
            <Row className={styles.Chart} align="middle">
              <LineChart />
            </Row>
          </Panel>
        </Collapse>
      </Row>
    </div>
  )
}

export default memo(Charts)
