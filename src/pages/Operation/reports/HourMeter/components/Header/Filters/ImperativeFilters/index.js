import React, { useContext } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Button, DatePicker, Space } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'

import SelectUserSectors from '@/components/Users/SelectUserSectors'

import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ActionButtons } from './Components/ActionButtons'
import { SearchButton } from '@/components/SearchButton'
import SelectYesOrNo from '@/components/SelectYesOrNo'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import SelectEquipmentsTracking from '@/components/Equipments/SelectEquipmentsTracking'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'

const lastHourMeterManager = ({ value, appcontext }) => {
  const { imperativeFilterOptions } = appcontext

  const lastHourMeterOption = imperativeFilterOptions.find(
    ({ name }) => name === 'lastHourMeter'
  )

  lastHourMeterOption.onChange(value)
}

export const ImperativeFilters = () => {
  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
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
            <FormItem name="SetorID">
              <SelectUserSectors />
            </FormItem>
            <FormItem name="lastHourMeter" required={true} useCustomOnChange>
              <SelectYesOrNo
                onChange={value => lastHourMeterManager({ value, appcontext })}
              />
            </FormItem>
            <FormItem name="trackingType">
              <SelectEquipmentsTracking />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      <ActionButtons>
        <SearchButton loading={loading} disabled={loading} onClick={Search} />
        <ExportButton
          description={formatMessage({
            id: 'field.export.hourmeter',
          })}
          type={'Hourmeter'}
          parameters={imperativeFiltersValues}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
