import { useMemo, useState } from 'react'
import { Form } from 'antd'
import { formatMessage } from 'umi'

import AntBarChart from '@/components/Dashboard/Charts/AntBarChart'
import AntLiquidChart from '@/components/Dashboard/Charts/AntLiquidChart'
import AntPieChart from '@/components/Dashboard/Charts/AntPieChart'
import ChartContainer from '@/components/Dashboard/ChartContainer'

import styles from './index.less'
import AntSelectForm from '@/components/Dashboard/FormInputs/AntSelectForm'

function OperatingIndicesArea({ operationalIndex = {}, causesOfDelay = {} }) {
  const [fleetId, setFleetId] = useState(-1)
  const [form] = Form.useForm()

  const causesOfDelayData = useMemo(() => {
    if (!causesOfDelay) {
      return []
    }
    return fleetId === -1 ? causesOfDelay.total : causesOfDelay.fleets[fleetId]
  }, [causesOfDelay, fleetId])

  const timeCategories = useMemo(() => {
    if (!operationalIndex) {
      return []
    }

    const dataSource =
      fleetId === -1 ? operationalIndex.total : operationalIndex.fleets[fleetId]

    const result = []
    const codes = ['HTEF', 'HTP', 'HTAO', 'HTNP', 'HOI', 'HOE', 'HMC', 'HMP']
    for (const cod of codes) {
      if (dataSource?.timeCategories?.[cod]) {
        result.push({
          label: formatMessage({ id: `dashboard.equipment.pieChart.${cod}` }),
          value: dataSource.timeCategories[cod],
        })
      }
    }
    return result
  }, [operationalIndex, fleetId])

  const indicatorsData = useMemo(() => {
    if (!operationalIndex) {
      return []
    }
    const dataSource =
      fleetId === -1 ? operationalIndex.total : operationalIndex.fleets[fleetId]

    if (!dataSource?.DF && !dataSource?.UF && !dataSource?.RO) {
      return []
    }

    return [
      {
        label: 'DF(%)',
        value: dataSource?.DF,
      },
      {
        label: 'UF(%)',
        value: dataSource?.UF,
      },
      {
        label: 'RO(%)',
        value: dataSource?.RO,
      },
    ]
  }, [operationalIndex, fleetId])

  const filterOptions = useMemo(() => {
    const allOption = { id: -1, desc: formatMessage({ id: 'expressions.all' }) }
    setFleetId(-1)
    form.setFieldValue('fleetID', -1)
    if (!operationalIndex?.filterOptions) {
      return []
    }

    return [allOption, ...operationalIndex.filterOptions.fleetFilter]
  }, [operationalIndex])

  const labelValue = formatMessage({ id: 'field.value' })

  return (
    <ChartContainer title={''}>
      <div className={styles.container}>
        <div className={styles.filter}>
          <h3>{formatMessage({ id: 'report.title.operationalIndexes' })}</h3>
          <Form
            layout="vertical"
            name="Filter"
            form={form}
            initialValues={{ fleetId }}
            wrapperCol={{ xl: 32 }}
          >
            <AntSelectForm
              name={'fleetID'}
              labelId={'dashboard.filter.equipament.fleet'}
              placeholderId={'dashboard.filter.equipament.fleet.placeholder'}
              options={filterOptions}
              value={fleetId}
              onChange={value => setFleetId(value)}
              allowClear={false}
            />
          </Form>
        </div>
        <div className={styles.charts}>
          <ChartContainer isEmptyComponent={!indicatorsData.length}>
            <div className={styles.liquidCharts}>
              {indicatorsData?.map((item, index) => (
                <AntLiquidChart
                  key={`liquidChart-${index}`}
                  label={item.label}
                  value={item.value}
                />
              ))}
            </div>
          </ChartContainer>
          <ChartContainer
            title={formatMessage({
              id: 'dashboard.equipament.timeCategoriesInPercentage',
            })}
            isEmptyComponent={!timeCategories?.length > 0}
          >
            <AntPieChart data={timeCategories} colorField="label" />
          </ChartContainer>
        </div>
        <ChartContainer
          title={formatMessage({ id: 'dashboard.equipament.causesOfDelay' })}
          titleAlign="center"
          isEmptyComponent={!causesOfDelayData?.length > 0}
        >
          <AntBarChart
            data={causesOfDelayData?.map(item => ({
              ...item,
              [labelValue]: item.value,
            }))}
            xField={labelValue}
            yField={'desc'}
            labelPosition="right"
          />
        </ChartContainer>
      </div>
    </ChartContainer>
  )
}

export default OperatingIndicesArea
