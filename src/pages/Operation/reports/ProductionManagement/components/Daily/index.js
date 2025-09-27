import React, { useContext, useEffect, useState } from 'react'
import { Form, DatePicker, TimePicker, Typography, Row } from 'antd'
import { formatMessage } from 'umi'
import moment from 'moment'

import CostCentersClassifications from './CostCentersClassifications'

import { ReportContext } from '../../Context/ReportContext'
import { Collapsable } from '@/components/Collapsable'
import { TableContainer } from '../TableContainer'
import { getDefaultDateFormat } from '@/utils/report/tableUtils'

import { ResetButton } from '@/components/ResetButton'
import { SearchButton } from '@/components/SearchButton'
import GoalsCostCentersClassifications from './GoalsCostCentersClassifications'
import styles from './index.less'

const { Text } = Typography

const Daily = () => {
  const [loadingDaily, setLoadingDaily] = useState(false)
  const [form] = Form.useForm()
  const {
    dailySearch,
    loading,
    imperativeFiltersValues,
    monthlyFullData,
  } = useContext(ReportContext)

  function resetFilterDailyView() {
    form.setFields([
      {
        name: 'dateStart',
        value: moment(imperativeFiltersValues.dateStart),
        errors: null,
      },
      {
        name: 'hourStart',
        value: moment(imperativeFiltersValues.dateStart),
        errors: null,
      },
      {
        name: 'dateEnd',
        value: moment(imperativeFiltersValues.dateEnd),
        errors: null,
      },
      {
        name: 'hourEnd',
        value: moment(imperativeFiltersValues.dateEnd),
        errors: null,
      },
    ])
  }

  async function searchDailyDates() {
    try {
      setLoadingDaily(true)
      form.setFields([
        { name: 'dateStart', errors: null },
        { name: 'dateEnd', errors: null },
      ])
      await form.validateFields().then(async values => {
        const dailyDateStart = `${moment(values.dateStart).format(
          'YYYY-MM-DD'
        )} ${moment(values.hourStart).format('HH:mm:ss')}`
        const dailyDateEnd = `${moment(values.dateEnd).format(
          'YYYY-MM-DD'
        )} ${moment(values.hourEnd).format('HH:mm:ss')}`

        if (moment(dailyDateStart).isAfter(moment(dailyDateEnd))) {
          form.setFields([
            {
              name: 'dateStart',
              errors: [
                formatMessage({
                  id: 'date.validate.dateStartGreaterEnd',
                }),
              ],
            },
          ])
          return
        }

        await dailySearch({ dateStart: dailyDateStart, dateEnd: dailyDateEnd })
      })
    } catch (error) {
      console.error('error feting data', error)
    } finally {
      setLoadingDaily(false)
    }
  }

  useEffect(() => {
    resetFilterDailyView()
  }, [monthlyFullData])

  return (
    <div className={styles.container}>
      <Collapsable titleId={'productionManagement.collapse.daily'} open>
        <Form
          name="dailyViewForm"
          layout="vertical"
          form={form}
          style={{
            paddingRight: '20px',
          }}
          disabled={loading}
          initialValues={{
            dateStart: moment(imperativeFiltersValues.dateStart),
            hourStart: moment(imperativeFiltersValues.dateStart),
            dateEnd: moment(imperativeFiltersValues.dateEnd),
            hourEnd: moment(imperativeFiltersValues.dateEnd),
          }}
        >
          <Text className={styles.formRowLabel}>
            {formatMessage({ id: 'productionManagement.daily.view' })}
          </Text>
          <Row className={styles.formRow}>
            <ResetButton onClick={resetFilterDailyView} />
            <Form.Item
              label={formatMessage({ id: 'date.start.placeholder' })}
              name="dateStart"
              style={{ width: '120px' }}
            >
              <DatePicker
                showTime={false}
                allowClear={false}
                className={styles.DatePicker}
                format={getDefaultDateFormat()}
              />
            </Form.Item>
            <Form.Item
              label={formatMessage({ id: 'hour.start.placeholder' })}
              name="hourStart"
              style={{ width: '95px' }}
            >
              <TimePicker
                allowClear={false}
                className={styles.DatePicker}
                format={'HH:mm:ss'}
              />
            </Form.Item>
            <Form.Item
              label={formatMessage({ id: 'date.end.placeholder' })}
              name="dateEnd"
              style={{ width: '120px' }}
            >
              <DatePicker
                showTime={false}
                allowClear={false}
                className={styles.DatePicker}
                format={getDefaultDateFormat()}
              />
            </Form.Item>
            <Form.Item
              label={formatMessage({ id: 'hour.end.placeholder' })}
              name="hourEnd"
              style={{ width: '95px' }}
            >
              <TimePicker
                allowClear={false}
                className={styles.DatePicker}
                format={'HH:mm:ss'}
              />
            </Form.Item>
            <Form.Item
              label=""
              style={{
                display: 'flex',
                flexDirection: 'column-reverse',
              }}
            >
              <SearchButton
                className={styles.buttonSearch}
                loading={loading || loadingDaily}
                onClick={searchDailyDates}
              />
            </Form.Item>
          </Row>
        </Form>

        <TableContainer>
          <CostCentersClassifications
            showDefinedByParameter
            loading={loading || loadingDaily}
          />
          <CostCentersClassifications loading={loading || loadingDaily} />
          <GoalsCostCentersClassifications loading={loading || loadingDaily} />
        </TableContainer>
      </Collapsable>
    </div>
  )
}

export default Daily
