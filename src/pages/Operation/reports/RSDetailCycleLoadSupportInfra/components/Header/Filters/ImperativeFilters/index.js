import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, DatePicker, notification } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import moment from 'moment'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'
import { useSelector } from 'dva'

import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ActionButtons } from './Components/ActionButtons'
import { SearchButton } from '@/components/SearchButton'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'
import SelectUserSectors from '@/components/Users/SelectUserSectors'
import SelectEquipmentsClassification from '@/components/Equipments/SelectEquipmentsClassification'
import SelectEquipamentTag from '@/components/Equipments/SelectEquipamentTag'

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'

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
  const currentUser = useSelector(state => state.user.currentUser)
  const userID = currentUser.UsuarioID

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
            <FormItem name="SetorID">
              <SelectUserSectors />
            </FormItem>

            <FormItem name="equipmentClassificationID">
              <SelectEquipmentsClassification
                allowSelectAll
                filterEquipmentClassificationID={[21, 22, 23]}
              />
            </FormItem>
            <FormItem name="equipmentTag">
              <SelectEquipamentTag
                allowSelectAll
                filterEquipmentClassificationID={
                  imperativeFiltersValues?.equipmentClassificationID
                }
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
            id: 'report.title.export.detailCycleLoadSupportInfra',
          })}
          type={'DetailCycleLoadSupportInfra'}
          parameters={{
            ...imperativeFiltersValues,
            userID,
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
