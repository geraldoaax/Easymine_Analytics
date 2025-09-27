import { Row, Col, Typography, Empty, Tooltip } from 'antd'
import { getLocale, formatMessage } from 'umi'
import ProgressBar from '@/pages/Operation/dashboards/dashboardOperationalEfficiency/components/Charts/components/ProgressBar'
import { formatNumber } from '@/pages/Operation/dashboards/dashboardOperationalEfficiency/utils'
import styles from './index.less'

const { Text } = Typography

const CardReasons = ({ dados, titleId }) => (
  <div>
    <div className={styles.title}>
      <Text strong style={{ fontSize: 13 }}>
        {formatMessage({
          id: titleId,
        }).toUpperCase()}
      </Text>
    </div>
    {!dados.length && (
      <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
        <Empty
          imageStyle={{ height: 25 }}
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        />
      </div>
    )}
    {dados.map((item, index) => (
      <Tooltip
        key={item.Descricao}
        title={`${item.Descricao}: ${Intl.NumberFormat(getLocale(), {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
        }).format(item.Percentual)}%`}
        placement="top"
        mouseEnterDelay={0.5}
        openClassName={styles.tooltipOpen}
      >
        <Col className={styles.reasonItem}>
          <Row>
            <Text>{item.Descricao}:</Text>
          </Row>
          <Row style={{ alignItems: 'center', gap: 3 }}>
            <Col span={19}>
              <ProgressBar
                colorIndex={index}
                valuePercent={item.Percentual}
                valueMinutes={item.TempoMinutos}
              />
            </Col>

            <Col span={4}>
              <Text strong>
                {formatNumber(item.Percentual)}
                {'%'}
              </Text>
            </Col>
          </Row>
        </Col>
      </Tooltip>
    ))}
  </div>
)

export default CardReasons
