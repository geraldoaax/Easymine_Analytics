import { ReportContext } from '../../../Context/ReportContext'
import { Form, Input, Row, Col } from 'antd'
import { useContext } from 'react'
import styles from './index.less'
import { formatMessage } from 'umi'

export default function InfractionDetail() {
  const [form] = Form.useForm()

  const onFormLayoutChange = ({ layout }) => {
    setFormLayout(layout)
  }

  const appcontext = useContext(ReportContext)

  let infraction = []

  infraction = { ...appcontext.record }

  return (
    <div className={styles.Margin}>
      <Form layout="vertical" form={form} className={styles.Collapse}>
        <Row>
          <Col span={8}>
            <Form.Item
              label={formatMessage({ id: 'field.speedAnomalys.date' })}
            >
              <Input
                disabled
                name="Data"
                value={infraction.Data}
                className={styles.Input}
              />
            </Form.Item>
            <Form.Item
              label={formatMessage({ id: 'field.speedAnomalys.name' })}
            >
              <Input
                disabled
                name="Nome do Operador"
                value={infraction.Nome}
                className={styles.Input}
              />
            </Form.Item>
            <Form.Item
              label={formatMessage({ id: 'field.speedAnomalys.equipment' })}
            >
              <Input
                disabled
                name="TAG"
                value={infraction.Equipamento}
                className={styles.Input}
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              label={formatMessage({ id: 'field.speedAnomalys.climateArea' })}
            >
              <Input
                disabled
                name="Área de Segurança"
                value={infraction.Area}
                className={styles.Input}
              />
            </Form.Item>
            <Form.Item
              label={formatMessage({ id: 'field.speedAnomalys.climate' })}
            >
              <Input
                disabled
                name="Clima"
                value={infraction.Clima}
                className={styles.Input}
              />
            </Form.Item>
            <Form.Item
              label={formatMessage({ id: 'field.speedAnomalys.speed' })}
            >
              <Input
                disabled
                name="Velocidade"
                value={infraction.Velocidade}
                className={styles.Input}
              />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item
              label={formatMessage({ id: 'field.speedAnomalys.speedMin' })}
            >
              <Input
                disabled
                name="Velocidade Mínima Permitida"
                value={infraction.VelocidadeMin}
                className={styles.Input}
              />
            </Form.Item>
            <Form.Item
              label={formatMessage({ id: 'field.speedAnomalys.speedMax' })}
            >
              <Input
                disabled
                name="Velocidade Máxima Permitida"
                value={infraction.VelocidadeMax}
                className={styles.Input}
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  )
}
