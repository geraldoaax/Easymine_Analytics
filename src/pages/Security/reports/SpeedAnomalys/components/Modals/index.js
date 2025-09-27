// insira os modais aqui
import { Modal, Row, Col } from 'antd'
import { useContext } from 'react'
import { formatMessage } from 'umi'
import { ReportContext } from '../../Context/ReportContext'
import InfractionDetail from '../../Data/components/InfractionDetail'
import InfractionMap from '../../Data/components/InfractionMap'
import styles from './index.less'

export const Modals = () => {
  const appcontext = useContext(ReportContext)
  const record = appcontext.record

  return (
    <>
      <Modal
        title={`${formatMessage({ id: 'title.speedAnomalys.lookMapView' })}`}
        open={appcontext.visibleModalLookMap}
        footer={null}
        onCancel={appcontext.hideLookMap}
        width={1000}
      >
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <InfractionMap visible={appcontext.visibleModalLookMap} />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <InfractionDetail />
          </Col>
        </Row>
      </Modal>
    </>
  )
}
