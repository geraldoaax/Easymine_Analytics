import React, { useContext, useState } from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'

import ChartContainer from '@/components/Dashboard/ChartContainer'
import AntColumnChart from '@/components/Dashboard/Charts/AntColumnChart'
import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'
import AntBarChart from '@/components/Dashboard/Charts/AntBarChart'

import { StackContext } from '../../contexts/StackContext'
import { Form, Select, Spin } from 'antd'

const STACK_LABEL = formatMessage({ id: 'dashboard.filter.stack' })
const STACK_PLANNED = formatMessage({
  id: 'dashboard.stack.description.expectedTonPile',
})
const STACK_EXECUTED = formatMessage({
  id: 'dashboard.stack.description.tonsCarried',
})

function Charts() {
  const [stackSelected, setStackSelected] = useState(null)
  const appContext = useContext(StackContext)
  const { data, loading } = appContext

  if (!data) return <EmptyChartArea customLabel=" " />

  const handleViewStack = stackId => {
    if (!stackId) {
      setStackSelected(null)
      return
    }
    const stackData = data.find(item => item.stackId === stackId)
    if (stackData) {
      setStackSelected([
        {
          label: stackData.stackName,
          value: stackData.planned,
          type: STACK_PLANNED,
        },
        {
          label: stackData.stackName,
          value: stackData.executed,
          type: STACK_EXECUTED,
        },
      ])
    }
  }
  return (
    <div className={styles.container}>
      {loading && (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      )}
      <ChartContainer>
        <Form.Item
          name="stack"
          className={styles.formItem}
          label={formatMessage({ id: 'dashboard.filter.stack' })}
        >
          <Select
            className={styles.select}
            disabled={loading || !data.length}
            loading={loading}
            onChange={handleViewStack}
            options={data?.map(item => ({
              label: item.stackName,
              value: item.stackId,
            }))}
            allowClear
          />
        </Form.Item>
        {stackSelected && (
          <AntBarChart
            data={stackSelected}
            seriesField={'type'}
            labelPosition="right"
            legendPosition="top"
            isGroup
          />
        )}
      </ChartContainer>
      <h2 className={styles.title}>
        {formatMessage({ id: 'dashboard.stack.stackHistory' })}
      </h2>
      <ChartContainer
        title={formatMessage({ id: 'dashboard.stack.stackFormation' })}
        isEmptyComponent={!data.length > 0}
      >
        <AntColumnChart
          data={data.flatMap(item => [
            {
              value: item.planned,
              label: `${STACK_LABEL} ${item.stackName}`,
              type: STACK_PLANNED,
            },
            {
              value: item.executed,
              label: `${STACK_LABEL} ${item.stackName}`,
              type: STACK_EXECUTED,
            },
          ])}
          legendPosition="top"
          seriesField={'type'}
          isGroup
          columnWidth={50}
          scrollColumnWidth={150}
          scrollBarType={'horizontal'}
          rotate
        />
      </ChartContainer>
    </div>
  )
}

export default Charts
