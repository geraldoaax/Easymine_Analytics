import React from 'react'
import { formatMessage } from 'umi'
import { Table } from 'antd'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

function TransportEquipmentCycleInformation({
  data = [],
  itemClass,
  useScroll,
  width,
}) {
  const columns = [
    {
      title: formatMessage({ id: 'field.destiny' }),
      dataIndex: 'Destino',
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'operationalControl.field.production.hour',
      }),
      dataIndex: 'ProducaoHora',
      align: 'center',
    },
    {
      title: formatMessage({ id: 'operationalControl.field.queue.unload' }),
      children: [
        {
          title: formatMessage({
            id: 'operationalControl.field.one.hour',
          }),
          dataIndex: 'TempoMedioFilaDescarga1Hr',
          align: 'center',
          render: (_, record) => record.TempoMedioFilaDescarga1Hr || '-',
        },
        {
          title: formatMessage({
            id: 'operationalControl.field.twenty.minutes',
          }),
          dataIndex: 'TempoMedioFilaDescarga20Min',
          align: 'center',
          render: (_, record) => record.TempoMedioFilaDescarga20Min || '-',
        },
      ],
    },
    {
      title: formatMessage({ id: 'operationalControl.field.unload' }),
      children: [
        {
          title: formatMessage({
            id: 'operationalControl.field.one.hour',
          }),
          dataIndex: 'TempoMedioDescarga1Hr',
          align: 'center',
          render: (_, record) => record.TempoMedioDescarga1Hr || '-',
        },
        {
          title: formatMessage({
            id: 'operationalControl.field.twenty.minutes',
          }),
          dataIndex: 'TempoMedioDescarga20Min',
          align: 'center',
          render: (_, record) => record.TempoMedioDescarga20Min || '-',
        },
      ],
    },
    {
      title: formatMessage({ id: 'operationalControl.field.average.speed' }),
      children: [
        {
          title: formatMessage({
            id: 'operationalControl.field.one.hour',
          }),
          dataIndex: 'VelMedia1Hr',
          align: 'center',
          render: (_, record) => record.VelMedia1Hr || '-',
        },
        {
          title: formatMessage({
            id: 'operationalControl.field.twenty.minutes',
          }),
          dataIndex: 'VelMedia20Min',
          align: 'center',
          render: (_, record) => record.VelMedia20Min || '-',
        },
      ],
    },
    {
      title: formatMessage({ id: 'operationalControl.field.full.speed' }),
      children: [
        {
          title: formatMessage({
            id: 'operationalControl.field.one.hour',
          }),
          dataIndex: 'VelCheio1Hr',
          align: 'center',
          render: (_, record) => record.VelCheio1Hr || '-',
        },
        {
          title: formatMessage({
            id: 'operationalControl.field.twenty.minutes',
          }),
          dataIndex: 'VelCheio20Min',
          align: 'center',
          render: (_, record) => record.VelCheio20Min || '-',
        },
      ],
    },
    {
      title: formatMessage({ id: 'operationalControl.field.empty.speed' }),
      children: [
        {
          title: formatMessage({
            id: 'operationalControl.field.one.hour',
          }),
          dataIndex: 'VelVazio1Hr',
          align: 'center',
          render: (_, record) => record.VelVazio1Hr || '-',
        },
        {
          title: formatMessage({
            id: 'operationalControl.field.twenty.minutes',
          }),
          dataIndex: 'VelVazio20Min',
          align: 'center',
          render: (_, record) => record.VelVazio20Min || '-',
        },
      ],
    },
    {
      title: formatMessage({ id: 'operationalControl.field.dmt.empty.full' }),
      dataIndex: 'DMTVazioCheio',
      align: 'center',
      render: (_, record) => record.DMTVazioCheio || '-',
    },
  ]
  return (
    <section className={styles.container + ' ' + itemClass} style={{ width }}>
      <h1 className={styles.title}>
        {formatMessage({ id: 'operationalControl.transport.equipment' })}
      </h1>
      <div className={styles.tableContainer}>
        {data.length ? (
          <Table
            dataSource={data}
            columns={columns}
            size="small"
            scroll={useScroll ? { y: 250 } : undefined}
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

export default TransportEquipmentCycleInformation
