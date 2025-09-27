import React from 'react'
import { Empty, Typography } from 'antd'
import { formatNumber } from '@/pages/Operation/dashboards/dashboardOperationalEfficiency/utils'
import ProgressBar from '@/pages/Operation/dashboards/dashboardOperationalEfficiency/components/Charts/components/ProgressBar'
import styles from './index.less'

const { Text } = Typography

/**
 * Componente para exibir os principais motivos
 * @param {object} props
 * @param {import('../../../../services/types').TReason[]} props.reasons - Array de objetos com os motivos e seus percentuais
 * @returns {JSX.Element}
 */
function TopReasons({ reasons }) {
  return (
    <div className={styles.container}>
      {!reasons.length && (
        <div
          style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
        >
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
        </div>
      )}
      {reasons.map((item, index) => (
        <div className={styles.reasonItem} key={item.OcorrenciaTipoID}>
          <div style={{ width: '200px' }}>
            <Text>{item.Descricao}:</Text>
          </div>

          <div
            className={styles.progressContainer}
            style={{ width: 'calc(100% - 256px)' }}
          >
            <ProgressBar
              colorIndex={index}
              valuePercent={item.Percentual}
              valueMinutes={item.TempoMinutos}
            />
          </div>

          <div style={{ width: '50px' }}>
            <Text strong>
              {formatNumber(item.Percentual)}
              {'%'}
            </Text>
          </div>
        </div>
      ))}
    </div>
  )
}

export default TopReasons
