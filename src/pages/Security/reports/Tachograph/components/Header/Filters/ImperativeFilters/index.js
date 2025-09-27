import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Button, DatePicker, Space } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import { Collapsable } from '@/components/Collapsable'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'
import SelectUserSectors from '@/components/Users/SelectUserSectors'
import SelectEquipamentTag from '@/components/Equipments/SelectEquipamentTag'
import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ActionButtons } from './Components/ActionButtons'
import { SearchButton } from '@/components/SearchButton'
import moment from 'moment'
import { getTimezone } from '@/utils/Dates'
import {
  dateTimeFormat_en_US,
  dateTimeFormat_pt_BR,
  getDefaultDateTimeFormat,
} from '@/utils/report/tableUtils'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'

export const ImperativeFilters = () => {
  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
    SetImperativeFilters,
  } = appcontext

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
                // format="DD/MM/YYYY HH:mm:ss"
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.start.placeholder' })}
                onKeyDown={event => {
                  if (event.key === 'F4') {
                    SetImperativeFilters(
                      'dateStart',
                      moment(imperativeFiltersValues.dateEnd)
                        .subtract(15, 'm')
                        .utc(getTimezone())
                    )
                  }
                }}
              />
            </FormItem>
            <FormItem name="dateEnd">
              <DatePicker
                showTime={true}
                className={styles.DatePicker}
                // format="DD/MM/YYYY HH:mm:ss"
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
                onKeyDown={event => {
                  if (event.key === 'F4') {
                    SetImperativeFilters(
                      'dateEnd',
                      moment(imperativeFiltersValues.dateStart)
                        .add(15, 'm')
                        .utc(getTimezone())
                    )
                  }
                }}
              />
            </FormItem>
            <FormItem name="sectorId">
              <SelectUserSectors />
            </FormItem>
            <FormItem name="equipmentId">
              <SelectEquipamentTag allowSelectAll />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      <ActionButtons>
        <SearchButton loading={loading} disabled={loading} onClick={Search} />
        <ExportButton
          description={formatMessage({
            id: 'report.title.export.virtualTachograph',
          })}
          type={'VirtualTachograph'}
          parameters={imperativeFiltersValues}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
