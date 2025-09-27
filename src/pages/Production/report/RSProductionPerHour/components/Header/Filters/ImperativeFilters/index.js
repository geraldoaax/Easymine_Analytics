import React, { useContext, useEffect, useState } from 'react'
import { Col, DatePicker, notification, Row, Select } from 'antd'
import { formatMessage } from 'umi'
import moment from 'moment'
import styles from './index.less'

import SelectMultipleUserSectors from '@/components/Users/SelectMultipleUserSectors'
import { ActionButtons } from './Components/ActionButtons'
import { ResetButton } from '@/components/ResetButton'
import { SearchButton } from '@/components/SearchButton'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'
import {
  ImperativeFilterForm as Form,
  ImperativeFilterItem as FormItem,
} from '@/components/ImperativeFilterForm'
import { Selectors } from './Components/Selectors'
import { Toolbar } from './Components/Toolbar'

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { ReportContext } from '../../../../Context/ReportContext'

export const ImperativeFilters = () => {
  const [error, setError] = useState(false)

  const appContext = useContext(ReportContext)

  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
    getFilters,
  } = appContext
  const { dateStart, dateEnd } = imperativeFiltersValues

  function handleSearch() {
    if (!validateDates()) {
      notification.error({
        message: '',
        description: formatMessage({
          id: 'outputMaterials.error.dateEnd.cannot.be.less.than.dateStart',
        }),
      })
      return
    }
    Search()
  }

  function validateDates() {
    setError(false)
    if (moment(dateStart).isAfter(moment(dateEnd))) {
      setError(true)
      return false
    }
    return true
  }

  useEffect(() => {
    validateDates()
  }, [imperativeFiltersValues])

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
                showNow={false}
                showTime
                disabledTime={() => ({
                  disabledHours: () => false,
                  disabledMinutes: () =>
                    Array.from({ length: 60 }, (_, i) => i + 1),
                  disabledSeconds: () =>
                    Array.from({ length: 60 }, (_, i) => i + 1),
                })}
                hideDisabledOptions
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.start.placeholder' })}
              />
            </FormItem>

            <FormItem name="dateEnd">
              <DatePicker
                showNow={false}
                showTime
                disabledTime={() => ({
                  disabledHours: () => false,
                  disabledMinutes: () =>
                    Array.from({ length: 59 }, (_, i) => i),
                  disabledSeconds: () =>
                    Array.from({ length: 59 }, (_, i) => i),
                })}
                hideDisabledOptions
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
                status={error ? 'error' : ''}
              />
            </FormItem>

            <FormItem name="setorID">
              <SelectMultipleUserSectors style={{ minWidth: 200 }} />
            </FormItem>

            <FormItem name="tipo">
              <Select
                options={[
                  {
                    label: formatMessage({ id: 'field.material' }),
                    value: 'MAT',
                  },
                  {
                    label: formatMessage({ id: 'field.materialSpecification' }),
                    value: 'EMA',
                  },
                  {
                    label: formatMessage({
                      id: 'field.costCenterClassification',
                    }),
                    value: 'CCC',
                  },
                  {
                    label: formatMessage({ id: 'field.cargoTag' }),
                    value: 'TCA',
                  },
                  {
                    label: formatMessage({ id: 'field.transportTag' }),
                    value: 'TTR',
                  },
                ]}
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
        <ExportButton
          description={formatMessage({
            id: 'menu.Basic.Production.report.productionPerHour',
          })}
          type="ProductionPerHour"
          parameters={{
            dateStart,
            dateEnd,
            ...getFilters(),
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
    </Col>
  )
}
