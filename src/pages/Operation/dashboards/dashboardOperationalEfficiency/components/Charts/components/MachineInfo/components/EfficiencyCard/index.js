import React from 'react'
import { formatMessage } from 'umi'
import { Col, Row } from 'antd'
import Icon, {
  ClockCircleFilled,
  ClockCircleOutlined,
  DashboardOutlined,
  FundOutlined,
  HistoryOutlined,
  HourglassOutlined,
} from '@ant-design/icons'

import { formatNumber } from '@/pages/Operation/dashboards/dashboardOperationalEfficiency/utils'
import MachineIcon from './icons/machine'
import CardInfo from './components/CardInfo'
import CardReasons from './components/CardReasons'

import styles from './index.less'

/**
 * Componente para exibir informações de eficiência da máquina
 * @param {object} param - Props do componente
 * @param {import('../../../../services/types').TMachineData} param.machineData - Dados da máquina de carga
 * @returns {JSX.Element}
 */
const EfficiencyCard = ({ machineData }) => {
  const {
    EquipamentoCarga,
    Origem,
    MassaTransportada,
    MassaPlanejada,
    TempoMedioCiclo,
    VelocidadeMediaVazio,
    VelocidadeMediaCheio,
    TempoCarregamento,
    CiclosPorHora,
    Ociosidade,
    MotivosPerdas,
    MotivosAtrasos,
  } = machineData

  return (
    <div className={styles.card}>
      <div className={styles.cardHead}>
        <Icon component={MachineIcon} />
        <h3 className={styles.cardTitle}>
          {EquipamentoCarga} - {Origem}
        </h3>
      </div>
      <div className={styles.cardBody}>
        <CardInfo
          label={formatMessage({ id: 'operationalEfficiency.field.mass' })}
          value={`${formatNumber(MassaTransportada, 3)}t / ${formatNumber(
            MassaPlanejada,
            3
          )}t`}
          icon={<FundOutlined />}
        />

        <CardInfo
          label={formatMessage({
            id: 'operationalEfficiency.field.avgCycleTime',
          })}
          value={`${formatNumber(TempoMedioCiclo)} ${formatMessage({
            id: 'operationalEfficiency.field.min',
          })}`}
          icon={<ClockCircleFilled />}
        />

        <CardInfo
          label={formatMessage({ id: 'operationalEfficiency.field.avgSpeed' })}
          value={`${formatNumber(VelocidadeMediaVazio)} / ${formatNumber(
            VelocidadeMediaCheio
          )} Km/h`}
          icon={<DashboardOutlined />}
        />

        <CardInfo
          label={formatMessage({
            id: 'operationalEfficiency.field.loadingTime',
          })}
          value={`${formatNumber(TempoCarregamento)} ${formatMessage({
            id: 'operationalEfficiency.field.min',
          })}`}
          icon={<ClockCircleOutlined />}
        />

        <CardInfo
          label={formatMessage({
            id: 'operationalEfficiency.field.cyclesPerHour',
          })}
          value={CiclosPorHora}
          icon={<HistoryOutlined />}
        />

        <CardInfo
          label={formatMessage({ id: 'operationalEfficiency.field.idleness' })}
          value={`${Ociosidade}%`}
          icon={<HourglassOutlined />}
        />

        <Row style={{ marginTop: 16 }}>
          <Col span={12}>
            <CardReasons
              dados={MotivosPerdas}
              titleId="operationalEfficiency.loss.reasons"
            />
          </Col>
          <Col span={12}>
            <CardReasons
              dados={MotivosAtrasos}
              titleId="operationalEfficiency.operation.delay.reasons"
            />
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default EfficiencyCard
