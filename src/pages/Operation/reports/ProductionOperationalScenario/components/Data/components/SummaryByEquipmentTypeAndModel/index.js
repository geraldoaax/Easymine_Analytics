import React from 'react'
import { formatMessage } from 'umi'
import { Table } from 'antd'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

function SummaryByEquipmentTypeAndModel({ data = [], itemClass, useScroll }) {
  const columns = [
    {
      title: formatMessage({ id: 'field.equipmentType' }),
      dataIndex: 'EquipamentoTipo',
      align: 'center',
    },
    {
      title: formatMessage({ id: 'field.modelFleet' }),
      dataIndex: 'EquipamentoModelo',
      align: 'center',
    },
    {
      title: formatMessage({ id: 'field.qty' }),
      dataIndex: 'Viagens',
      align: 'center',
      width: 80,
      render: (_, record) => record.Viagens || record.Carregamentos || '-',
    },
    {
      title: formatMessage({ id: 'field.massa' }),
      dataIndex: 'Massa',
      align: 'center',
      width: 80,
    },
  ]
  return (
    <section className={styles.container + ' ' + itemClass}>
      <h1 className={styles.title}>
        {formatMessage({
          id: 'productionOperationalScenario.summaryByEquipmentTypeAndModel',
        })}
      </h1>
      <div className={styles.tableContainer}>
        {data.length ? (
          <Table
            dataSource={data}
            columns={columns}
            size="small"
            scroll={useScroll ? { y: 350 } : undefined}
            style={{ fontSize: '13px', width: '100%' }}
            pagination={false}
          />
        ) : (
          <ChartNoData />
        )}
      </div>
    </section>
  )
}

export default SummaryByEquipmentTypeAndModel
