import React, { useContext, useEffect, useState } from 'react'
import { formatMessage, getLocale } from 'umi'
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

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import SelectMultipleCostCenterClassification from '@/components/SelectMultipleCostCenterClassification'
import SelectMaterialType from '@/components/SelectMaterialType'
import SelectEquipmentsProprietary from '@/components/Equipments/SelectEquipmentsProprietary'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'
import SelectMultipleMaterialType from '@/components/SelectMultipleMaterialType'
import SelectMultipleUserSectors from '@/components/Users/SelectMultipleUserSectors'
import SelectMultipleEquipmentsProprietary from '@/components/Equipments/SelectMultipleEquipmentsProprietary'

export const ImperativeFilters = () => {
    const [error, setError] = useState(false)

  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
  } = appcontext
  const { dateStart, dateEnd } = imperativeFiltersValues

  function hasInvalidFilters(values) {
    return Object.values(values).some(
      (v) => v === undefined || v === null || (Array.isArray(v) && v.length === 0)
    )
  }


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
            <FormItem name="CENTRODECUSTOID">
              <SelectMultipleCostCenterClassification />
            </FormItem>

            <FormItem name="SETORID">
              <SelectMultipleUserSectors style={{ minWidth: 200 }} />
            </FormItem>

            <FormItem name={'tipoMaterialID'}>
              <SelectMultipleMaterialType allowSelectAll />
            </FormItem>
            <FormItem name="PROPRIETARIOID">
              <SelectMultipleEquipmentsProprietary
                SetorID={imperativeFiltersValues?.SETORID || -1}
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      <ActionButtons>
        <SearchButton loading={loading} disabled={loading} onClick={handleSearch} />
        <ExportButton
          description={formatMessage({
            id: 'report.title.export.productionByDmt',
          })}
          type={'ProductionByDmt'}
          parameters={{
            ...imperativeFiltersValues,
            costCenterID: imperativeFiltersValues.CENTRODECUSTOID,
            materialTypeID: imperativeFiltersValues.tipoMaterialID,
            ownerID: imperativeFiltersValues.PROPRIETARIOID,
            SETORID: imperativeFiltersValues.SETORID,
            locale: getLocale(),
          }}
          loading={loading}
          disabled={loading || hasInvalidFilters(imperativeFiltersValues)}
        />
      </ActionButtons>
    </Col>
  )
}
