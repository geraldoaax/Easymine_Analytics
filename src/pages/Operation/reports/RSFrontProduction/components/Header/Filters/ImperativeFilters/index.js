import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, DatePicker, notification, Typography } from 'antd'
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

import SelectShiftType from '@/components/SelectShiftType'
import SelectMultipleUserSectors from '@/components/Users/SelectMultipleUserSectors'
import SelectMultipleEquipmentClassification from '@/components/Equipments/SelectMultipleEquipmentClassification'
import SelectMultipleEquipmentTag from '@/components/Equipments/SelectMultipleEquipmentTag'
import SelectMultipleEquipmentType from '@/components/Equipments/SelectMultipleEquipmentType'
import SelectMultipleEquipmentsProprietary from '@/components/Equipments/SelectMultipleEquipmentsProprietary'
import SelectMultipleEquipmentsModel from '@/components/Equipments/SelectMultipleEquipmentsModel'
import SelectMultipleShift from '@/components/Users/SelectMultipleShift'
import SelectMultipleTeam from '@/components/Users/SelectMultipleTeam'

const { Text } = Typography

export const ImperativeFilters = () => {
  const [error, setError] = useState(false)

  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
    getFilters,
  } = appcontext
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

  function dateFormatTimeZone(date) {
    if (typeof date === 'string') return date
    return moment(date)
      .utc(false)
      .format('YYYY-MM-DD HH:mm:ss')
  }

  useEffect(() => {
    validateDates()
  }, [imperativeFiltersValues])

  return (
    // <Collapsable titleId={'collapse.imperative.filters'} open>
    <Col className={styles.Container}>
      <Row gutter={20}>
        <Toolbar>
          <ResetButton onClick={ResetImperativeFilters} disabled={loading} />
        </Toolbar>
        <Selectors>
          <Form context={appcontext}>
            <FormItem name="dateStart">
              <DatePicker
                showTime={true}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.start.placeholder' })}
              />
            </FormItem>

            <FormItem name="dateEnd">
              <DatePicker
                showTime={true}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
                status={error ? 'error' : ''}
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
            id: 'field.title.frontProduction',
          })}
          type={'FrontProduction'}
          parameters={{
            dateStart: dateFormatTimeZone(dateStart),
            dateEnd: dateFormatTimeZone(dateEnd),
            ...getFilters(),
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
