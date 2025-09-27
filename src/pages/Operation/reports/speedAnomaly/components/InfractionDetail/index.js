import { ReportContext } from '@/pages/Operation/reports/speedAnomaly/components/contexts/ReportContext'
import { Form, Input } from 'antd'
import { useContext } from 'react'
import styles from './index.less'

export default function InfractionDetail() {
  const [form] = Form.useForm()

  const onFormLayoutChange = ({ layout }) => {
    setFormLayout(layout)
  }

  const appcontext = useContext(ReportContext)

  let infraction = []

  infraction = { ...appcontext.infraction }

  return (
    <div className={styles.Margin}>
      <Form layout={'horizontal'} form={form} className={styles.Collapse}>
        <Form.Item label="Data">
          <Input
            disabled
            name="Data"
            value={infraction.Data}
            style={{ color: 'white' }}
            className={styles.Input}
          />
        </Form.Item>
        <Form.Item label="Nome do Operador">
          <Input
            disabled
            name="Nome do Operador"
            value={infraction.Nome}
            style={{ color: 'white' }}
          />
        </Form.Item>
        <Form.Item label="Velocidade">
          <Input
            disabled
            name="Velocidade"
            value={infraction.Velocidade}
            style={{ color: 'white' }}
          />
        </Form.Item>
        <Form.Item label="Velocidade Mínima Permitida">
          <Input
            disabled
            name="Velocidade Mínima Permitida"
            value={infraction.VelocidadeMin}
            style={{ color: 'white' }}
          />
        </Form.Item>
        <Form.Item label="Velocidade Máxima Permitida">
          <Input
            disabled
            name="Velocidade Máxima Permitida"
            value={infraction.VelocidadeMax}
            style={{ color: 'white' }}
          />
        </Form.Item>
        <Form.Item label="TAG">
          <Input
            disabled
            name="TAG"
            value={infraction.Equipamento}
            style={{ color: 'white' }}
          />
        </Form.Item>
        <Form.Item label="Área de Segurança">
          <Input
            disabled
            name="Área de Segurança"
            value={infraction.Area}
            style={{ color: 'white' }}
          />
        </Form.Item>
        <Form.Item label="Clima">
          <Input
            disabled
            name="Clima"
            value={infraction.Clima}
            style={{ color: 'white' }}
          />
        </Form.Item>
      </Form>
    </div>
  )
}
