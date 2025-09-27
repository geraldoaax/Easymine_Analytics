import React, { useMemo } from 'react'
import { formatMessage } from 'umi'
import { Table } from 'antd'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

function ProductionPerHour({ data = [] }) {
  const columns = [
    {
      title: formatMessage({ id: 'field.weighing.hour' }),
      dataIndex: 'Hora',
      align: 'center',
    },
    {
      title: formatMessage({ id: 'productionOperationalScenario.field.ore' }),
      dataIndex: 'Minério',
      align: 'center',
      width: 70,
    },
    {
      title: formatMessage({
        id: 'productionOperationalScenario.field.sterile',
      }),
      dataIndex: 'Estéril',
      align: 'center',
      width: 70,
    },
    {
      title: formatMessage({ id: 'field.lossProfile.total' }),
      dataIndex: 'Total',
      align: 'center',
      width: 70,
    },
  ]

  const dataChart = useMemo(() => {
    const chunkedData = []
    for (let i = 0; i < data.length; i += 8) {
      chunkedData.push(data.slice(i, i + 8))
    }

    return chunkedData
  }, [data])

  return (
    <section className={styles.container}>
      <h1 className={styles.title}>
        {formatMessage({
          id: 'productionOperationalScenario.productionPerHour',
        })}
      </h1>
      <div className={styles.tableContainer}>
        {data.length ? (
          dataChart.map(groupData => (
            <Table
              dataSource={groupData}
              columns={columns}
              size="small"
              style={{ width: '100%' }}
              pagination={false}
            />
          ))
        ) : (
          <ChartNoData />
        )}
      </div>
    </section>
  )
}

export default ProductionPerHour
