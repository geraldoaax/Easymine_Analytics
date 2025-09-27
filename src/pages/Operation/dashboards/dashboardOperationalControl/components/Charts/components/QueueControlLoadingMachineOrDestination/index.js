import React from 'react'
import { formatMessage } from 'umi'
import { Table } from 'antd'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

function QueueControlLoadingMachineOrDestination({
  data = [],
  itemClass,
  useScroll,
  width,
  type = 'load',
}) {
  const labels = {
    load: {
      item: 'mapEquipment.label.loadingmachine',
      queue: 'operationalControl.field.queue.load',
    },
    unload: {
      item: 'field.destiny',
      queue: 'operationalControl.field.queue.unload',
    },
  }

  const fields = {
    load: {
      item: 'EquipamentoCarga',
      queueOneHour: 'FilaCarga1Hr',
      queueTwentyMinutes: 'FilaCarga20min',
    },
    unload: {
      item: 'Destino',
      queueOneHour: 'FilaDescarga1Hr',
      queueTwentyMinutes: 'FilaDescarga20min',
    },
  }

  const columns = [
    {
      title: formatMessage({ id: labels[type].item }),
      dataIndex: fields[type].item,
      align: 'center',
    },
    {
      title: formatMessage({ id: labels[type].queue }),
      children: [
        {
          title: formatMessage({
            id: 'operationalControl.field.one.hour',
          }),
          dataIndex: fields[type].queueOneHour,
          align: 'center',
          render: (_, record) => record[fields[type].queueOneHour] || '-',
        },
        {
          title: formatMessage({
            id: 'operationalControl.field.twenty.minutes',
          }),
          dataIndex: fields[type].queueTwentyMinutes,
          align: 'center',
          render: (_, record) => record[fields[type].queueTwentyMinutes] || '-',
        },
      ],
    },
  ]
  return (
    <section className={styles.container + ' ' + itemClass} style={{ width }}>
      <div className={styles.tableContainer}>
        <Table
          dataSource={data}
          columns={columns}
          size="small"
          scroll={useScroll ? { y: 250 } : undefined}
          style={{ fontSize: '13px', width: '100%' }}
          pagination={false}
        />
      </div>
    </section>
  )
}

export default QueueControlLoadingMachineOrDestination
