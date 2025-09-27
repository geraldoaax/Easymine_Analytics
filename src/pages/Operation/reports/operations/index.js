/* eslint-disable react/react-in-jsx-scope */
// #region import do react, antd, dva e umi
import { memo, useState, useContext } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, PageHeader, Tabs, Card } from 'antd'

// #endregion

// #region import do Context-Provider
import { Collapse, Select } from 'antd'
import { SettingOutlined } from '@ant-design/icons'
import ReportProvider from '@/pages/Operation/reports/operations/components/contexts/ReportContext'
// #endregion

// #region import do Context-Provider
import { ReportContext } from '@/pages/Operation/reports/operations/components/contexts/ReportContext'
// #endregion

// #region import dos components
// #endregion

// #region import dos componentes locais
import Data from '@/pages/Operation/reports/operations/components/Data'
import Header from '@/pages/Operation/reports/operations/components/ReportHeader/Header'
import Print from '@/pages/Operation/reports/operations/components/Print/index'
// #endregion

import Charts from './components/Charts'

import styles from './index.less'

// #region  P&D

// #endregion

function operations() {
  const { TabPane } = Tabs

  const [tabValue, setTabValue] = useState(1)

  const tabHandler = e => {
    setTabValue(e)
  }

  return (
    <ReportProvider>
      <h2>{formatMessage({ id: 'reportOperations.title' })}</h2>

      <div className={styles.div}>
        <PageHeader className={styles.PageHeader}>
          <Row>
            <Header />
          </Row>
          <Row>
            <div className="operations" />
            {/* <Charts /> */}
          </Row>
          <Row className={styles.DataRow}>
            <Data tabValue={tabValue} />
          </Row>
        </PageHeader>
      </div>
    </ReportProvider>
  )
}

export default memo(operations)
