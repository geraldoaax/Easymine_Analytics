import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Button, DatePicker, Space } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import { Collapsable } from '@/components/Collapsable'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'
import { getTodayFinalDate, getTodayInitialDate } from '@/utils/Dates'
import { useMultState } from '@/Hooks/useMultState'
import { CheckOutlined, DeleteOutlined } from '@ant-design/icons'

import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ActionButtons } from './Components/ActionButtons'
import { SearchButton } from '@/components/SearchButton'
import SelectUsersSectors from '@/components/Users/SelectUserSectors'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'

import {
  dateTimeFormat_en_US,
  dateTimeFormat_pt_BR,
  getDefaultDateTimeFormat,
} from '@/utils/report/tableUtils'

export const ImperativeFilters = () => {
  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
  } = appcontext

  let formartDateTimelanguage = formatMessage({ id: 'idioma' })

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
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.start.placeholder' })}
                showTime
              />
            </FormItem>
            <FormItem name="dateEnd">
              <DatePicker
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
                showTime
              />
            </FormItem>
            <FormItem name="setorID">
              <SelectUsersSectors allowSelectAll />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      <ActionButtons>
        <SearchButton loading={loading} disabled={loading} onClick={Search} />
        <ExportButton
          description={formatMessage({
            id: 'report.title.export.speedAnomaly',
          })}
          type={'SpeedAnomaly'}
          parameters={imperativeFiltersValues}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
