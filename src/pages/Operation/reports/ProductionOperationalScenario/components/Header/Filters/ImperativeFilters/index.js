import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, DatePicker, notification } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import moment from 'moment'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'

import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ActionButtons } from './Components/ActionButtons'
import { SearchButton } from '@/components/SearchButton'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import SelectMultipleMaterialType from '@/components/SelectMultipleMaterialType'

export const ImperativeFilters = () => {
  const [error, setError] = useState(false)

  const appContext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
  } = appContext
  const { dateStart, dateEnd } = imperativeFiltersValues

  function handleSearch() {
    const error = validateDates()

    if (error) {
      notification.error({
        message: formatMessage({ id: error }),
      })
      return
    }
    Search()
  }

  function validateDates() {
    setError(false)

    const start = moment(dateStart)
    const end = moment(dateEnd)

    if (start.isAfter(end)) {
      setError(true)
      return 'outputMaterials.error.dateEnd.cannot.be.less.than.dateStart'
    }

    const durationInHours = end.diff(start, 'hours', true)
    if (durationInHours > 24) {
      setError(true)
      return 'validator.search.more.1.days'
    }

    return false
  }

  useEffect(() => {
    validateDates()
  }, [dateStart, dateEnd])

  return (
    <Col className={styles.Container}>
      <Row gutter={20}>
        <Toolbar>
          <ResetButton onClick={ResetImperativeFilters} disabled={loading} />
        </Toolbar>
        <Selectors>
          <Form context={appContext}>
            <FormItem name="dateStart">
              <DatePicker
                showTime={true}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.start.placeholder' })}
                status={error ? 'error' : ''}
                style={{ width: 200 }}
              />
            </FormItem>

            <FormItem name="dateEnd">
              <DatePicker
                showTime={true}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
                status={error ? 'error' : ''}
                style={{ width: 200 }}
              />
            </FormItem>

            <FormItem name="material">
              <SelectMultipleMaterialType
                // extraOption={{ value: -2, label: '-' }}
                style={{ minWidth: 200 }}
              />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      <ActionButtons>
        <SearchButton
          loading={loading}
          disabled={loading}
          onClick={handleSearch}
        />
        {/* <ExportButton
          description={formatMessage({
            id: 'report.title.productionOperationalScenario',
          })}
          type={'DetailCycle'}
          parameters={{
            dateStart,
            dateEnd,
            material,
          }}
          loading={loading}
          disabled={loading}
        /> */}
      </ActionButtons>
    </Col>
  )
}
