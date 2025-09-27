import ReportProvider from '@/pages/Operation/reports/speedAnomaly/components/contexts/ReportContext'
import Data from '@/pages/Operation/reports/speedAnomaly/components/Data'
import InfractionDetail from '@/pages/Operation/reports/speedAnomaly/components/InfractionDetail'
import InfractionMap from '@/pages/Operation/reports/speedAnomaly/components/InfractionMap'
import Header from '@/pages/Operation/reports/speedAnomaly/components/ReportHeader/Header'
import { Col, Collapse, PageHeader, Row, Tabs } from 'antd'
import { memo, useState } from 'react'
import styles from './index.less'

function SpeedAnomaly() {
  const { Panel } = Collapse
  const { TabPane } = Tabs
  const [tabValue, setTabValue] = useState(1)
  const tabHandler = e => {
    setTabValue(e)
  }

  return (
    <ReportProvider>
      <Tabs defaultActiveKey="1" onChange={tabHandler}>
        <TabPane tab="Relatório" key="1">
          <div className={styles.div}>
            <PageHeader>
              <Row>
                <Header />
              </Row>
              {/* <Row>
                <Charts />
              </Row> */}
              <Row>
                <Col>
                  <InfractionMap />
                </Col>
                <Col>
                  <InfractionDetail />
                </Col>
              </Row>
              <Row className={styles.DataRow}>
                <Data tabValue={tabValue} />
                {/* <MapaPoint tabValue={tabValue} /> */}
              </Row>
            </PageHeader>
          </div>
        </TabPane>

        {/* <TabPane tab="Dados" key="2">
          <div className={styles.div}>
            <PageHeader>
              <Row>
                <Header />
              </Row>
              <Row className={styles.DataRow}>
                <Data tabValue={tabValue} />
                <MapaPoint tabValue={tabValue} />
              </Row>
            </PageHeader>
          </div>
        </TabPane> */}
      </Tabs>
    </ReportProvider>
  )
}

export default memo(SpeedAnomaly)
