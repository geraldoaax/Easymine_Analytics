import React from 'react'
import { formatMessage } from 'umi'
import { Table } from 'antd'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

function CycleDataLoadingMachine({ data = [], itemClass, useScroll, width }) {
  const columns = [
    {
      title: formatMessage({ id: 'mapEquipment.label.loadingmachine' }),
      dataIndex: 'EquipamentoCarga',
      align: 'center',
    },
    {
      title: formatMessage({ id: 'field.origin' }),
      dataIndex: 'Origem',
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'operationalControl.field.productivity.hour',
      }),
      dataIndex: 'ProdutividadeHora',
      align: 'center',
    },
    {
      title: formatMessage({ id: 'operationalControl.field.queue.load' }),
      children: [
        {
          title: formatMessage({
            id: 'operationalControl.field.one.hour',
          }),
          dataIndex: 'TempoMedioFilaCarga1Hr',
          align: 'center',
          render: (_, record) => record.TempoMedioFilaCarga1Hr || '-',
        },
        {
          title: formatMessage({
            id: 'operationalControl.field.twenty.minutes',
          }),
          dataIndex: 'TempoMedioFilaCarga20Min',
          align: 'center',
          render: (_, record) => record.TempoMedioFilaCarga20Min || '-',
        },
      ],
    },
    {
      title: formatMessage({ id: 'operationalControl.field.loading' }),
      children: [
        {
          title: formatMessage({
            id: 'operationalControl.field.one.hour',
          }),
          dataIndex: 'TempoMedioCarga1Hr',
          align: 'center',
          render: (_, record) => record.TempoMedioCarga1Hr || '-',
        },
        {
          title: formatMessage({
            id: 'operationalControl.field.twenty.minutes',
          }),
          dataIndex: 'TempoMedioCarga20Min',
          align: 'center',
          render: (_, record) => record.TempoMedioCarga20Min || '-',
        },
      ],
    },
    {
      title: formatMessage({ id: 'operationalControl.field.idleness' }),
      children: [
        {
          title: formatMessage({
            id: 'operationalControl.field.one.hour',
          }),
          dataIndex: 'Ociosidade1Hr',
          align: 'center',
          render: (_, record) => record.Ociosidade1Hr || '-',
        },
        {
          title: formatMessage({
            id: 'operationalControl.field.twenty.minutes',
          }),
          dataIndex: 'Ociosidade20Min',
          align: 'center',
          render: (_, record) => record.Ociosidade20Min || '-',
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
        {formatMessage({ id: 'operationalControl.cycle.data.loading.machine' })}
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

export default CycleDataLoadingMachine
