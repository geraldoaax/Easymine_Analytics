import { useContext } from 'react'
import { formatMessage } from 'umi'
import { Spin } from 'antd'

import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'
import ChartContainer from '@/components/Dashboard/ChartContainer'
import AntLineChart from '@/components/Dashboard/Charts/AntLineChart'
import AntGaugeChart from '@/components/Dashboard/Charts/AntGaugeChart'
import AntColumnChart from '@/components/Dashboard/Charts/AntColumnChart'

import OperatingIndicesArea from '../OperatingIndicesArea'
import TripsBulkTable from '../TripsBulkTable'
import { EquipmentsCardGroup } from '../EquipmentsCard'

import { EquipmentContext } from '../../contexts/EquipmentContext'
import styles from './index.less'

function CargoCharts() {
  const appContext = useContext(EquipmentContext)
  const {
    operationalIndex,
    causesOfDelay,
    tripsAndMass,
    equipments,
    loadingQueuePerShift,
    tonsBySpecificationMaterial,
    productivity,
    effectiveProductivity,
  } = appContext.cargoData

  if (!operationalIndex) return <EmptyChartArea />

  const fieldValueDescription = formatMessage({ id: 'field.value' })

  return (
    <div className={styles.container}>
      {appContext.loading && (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      )}
      <OperatingIndicesArea
        causesOfDelay={causesOfDelay}
        operationalIndex={operationalIndex}
      />
      <ChartContainer
        title={formatMessage({
          id: 'dashboard.equipament.cargo.movimentation',
        })}
        titleAlign="center"
      >
        <div className={styles.row}>
          {tripsAndMass && (
            <div className={styles.rowItem}>
              <ChartContainer
                title={formatMessage({
                  id: 'dashboard.equipament.cargo.tripsAndMass',
                })}
                titleAlign="center"
              >
                <TripsBulkTable data={tripsAndMass} />
              </ChartContainer>
            </div>
          )}
          {equipments && (
            <div className={styles.rowItem}>
              <ChartContainer
                title={formatMessage({
                  id: 'dashboard.equipament.cargo.quantityEquipments',
                })}
                titleAlign="center"
                isEmptyComponent={!equipments.total}
              >
                <EquipmentsCardGroup
                  cardList={[
                    {
                      id: -1,
                      desc: formatMessage({ id: 'equipment.title.equipments' }),
                      value: equipments.total,
                    },
                    ...equipments.bySpecificationMaterial,
                  ]}
                />
              </ChartContainer>
            </div>
          )}
        </div>
        <ChartContainer
          title={formatMessage({
            id: 'dashboard.equipament.cargo.loadQueuePerShift',
          })}
          titleAlign="center"
          isEmptyComponent={!loadingQueuePerShift?.length}
        >
          <AntLineChart
            data={loadingQueuePerShift.map(item => ({
              label: item.date,
              type: item.desc,
              value: item.valueDec,
              time: item.value,
            }))}
          />
        </ChartContainer>
      </ChartContainer>
      <ChartContainer
        title={formatMessage({ id: 'dashboard.equipament.cargo.tons' })}
        titleAlign="center"
        isEmptyComponent={!tonsBySpecificationMaterial?.length}
      >
        <div className={styles.dmtChartGrid}>
          {tonsBySpecificationMaterial?.map((item, index) => (
            <AntGaugeChart
              key={`tonGauges-${index}`}
              label={item.desc}
              value={item.value}
              posFix={'ton'}
              valuePercent={item.percent}
              height={100}
            />
          ))}
        </div>
      </ChartContainer>
      <div className={styles.row}>
        {productivity && (
          <div className={styles.rowItem}>
            <ChartContainer
              title={formatMessage({
                id: 'dashboard.equipament.cargo.productivity',
              })}
              titleAlign="center"
              isEmptyComponent={!productivity?.length}
            >
              <AntColumnChart
                data={productivity.map(item => ({
                  ...item,
                  [fieldValueDescription]: item.value,
                }))}
                xField="desc"
                yField={fieldValueDescription}
                horizontalSlider
              />
            </ChartContainer>
          </div>
        )}
        {effectiveProductivity && (
          <div className={styles.rowItem}>
            <ChartContainer
              title={formatMessage({
                id: 'dashboard.equipament.cargo.efetiveProductivity',
              })}
              titleAlign="center"
              isEmptyComponent={!effectiveProductivity?.length}
            >
              <AntColumnChart
                data={effectiveProductivity.map(item => ({
                  ...item,
                  [fieldValueDescription]: item.value,
                }))}
                xField="desc"
                yField={fieldValueDescription}
                horizontalSlider
              />
            </ChartContainer>
          </div>
        )}
      </div>
    </div>
  )
}

export default CargoCharts
