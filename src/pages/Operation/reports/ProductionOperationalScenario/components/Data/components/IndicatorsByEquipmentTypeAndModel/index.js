import React from 'react'
import { Table } from 'antd'
import { formatMessage } from 'umi'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

const IndicatorsByEquipmentTypeAndModel = ({
  data = [],
  itemClass,
  useScroll,
}) => {
  const columns = [
    {
      title: formatMessage({ id: 'field.equipmentType' }),
      dataIndex: 'EquipamentoTipo',
      align: 'center',
    },
    {
      title: formatMessage({ id: 'field.modelFleet' }),
      dataIndex: 'Frota',
      align: 'center',
    },
    {
      title: 'DF (%)',
      dataIndex: 'DF',
      align: 'center',
      width: 70,
    },
    {
      title: 'UF (%)',
      dataIndex: 'UF',
      align: 'center',
      width: 70,
    },
    {
      title: 'RO (%)',
      dataIndex: 'RO',
      align: 'center',
      width: 70,
    },
  ]

  return (
    <section className={styles.container + ' ' + itemClass}>
      <h1 className={styles.title}>
        {formatMessage({
          id: 'productionOperationalScenario.indicatorsByEquipmentTypeAndModel',
        })}
      </h1>
      {data.length ? (
        <Table
          dataSource={data}
          columns={columns}
          size="small"
          scroll={useScroll ? { y: 300 } : undefined}
          style={{ fontSize: '13px', width: '100%' }}
          pagination={false}
        />
      ) : (
        <ChartNoData />
      )}
    </section>
  )
}

export default IndicatorsByEquipmentTypeAndModel
