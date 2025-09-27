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

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { REPORT_TYPE_IDS, TITLE_ID } from '../../../../Settings/Constants'
import { SelectReportTypeMode } from './Components/SelectReportTypeMode'
import { FormItemClear } from './Components/FormItemClear'
import SelectArea from '@/components/FreightTerminal/SelectArea'
import SelectOrigins from '@/components/FreightTerminal/SelectOrigins'
import SelectClient from '@/components/FreightTerminal/SelectClient'
import SelectMaterialType from '@/components/SelectMaterialType'

export const ImperativeFilters = () => {
  const [error, setError] = useState(false)

  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
    reportTypeMode,
    updateReportTypeMode,
  } = appcontext
  const { dateStart, dateEnd } = imperativeFiltersValues
  const currentUser = useSelector(state => state.user.currentUser)
  const userid = currentUser.UsuarioID

  function handleSearch() {
    if (!validateDates()) {
      notification.error({
        message: '',
        description: formatMessage({
          id: 'error.dateEnd.cannot.be.less.than.dateStart',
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
            {/* <FormItem name="dateStart">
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
            </FormItem> */}
            <FormItemClear titleId="report.type.mode">
              <SelectReportTypeMode
                value={reportTypeMode}
                onChange={updateReportTypeMode}
              />
            </FormItemClear>

            <FormItem name="AreaID" hidden={reportTypeMode !== 'Area'}>
              <SelectArea allowSelectAll allowClear={false} style={{ minWidth: '200px' }} />
            </FormItem>

            <FormItem name="OrigemID" hidden={reportTypeMode !== 'Area'}>
              <SelectOrigins allowSelectAll style={{ minWidth: '200px' }} showMaterial />
            </FormItem>

            <FormItem name="MaterialID" hidden={reportTypeMode !== 'Area'}>
              <SelectMaterialType
                allowSelectAll
                style={{ minWidth: '200px' }}
              />
            </FormItem>

            <FormItem name="ClienteID" hidden={reportTypeMode !== 'Area'}>
              <SelectClient allowSelectAll style={{ minWidth: '200px' }} />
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
            id: TITLE_ID,
          })}
          type={REPORT_TYPE_IDS[reportTypeMode]}
          parameters={{
            ...imperativeFiltersValues,
            userid,
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
    </Col>
  )
}
