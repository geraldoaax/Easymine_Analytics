import React, { useContext } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, DatePicker, Checkbox } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'

import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ActionButtons } from '@/components/ActionButtons'
import { SearchButton } from '@/components/SearchButton'

import SelectUserSectors from '@/components/Users/SelectUserSectors'
import SelectYesOrNo from '@/components/SelectYesOrNo'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'
import moment from 'moment'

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
              />
            </FormItem>
            <FormItem name="sectorId" rules={[{ required: true }]}>
              <SelectUserSectors autoSelect={true} />
            </FormItem>
            <FormItem name="disregard">
              <SelectYesOrNo />
            </FormItem>
            <FormItem name="updated">
              <SelectYesOrNo />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      <ActionButtons>
        <SearchButton loading={loading} disabled={loading} onClick={Search} />

        <ExportButton
          description={formatMessage({
            id: 'report.title.export.incontingency.report',
          })}
          type={'CycleControl'}
          parameters={{
            ...imperativeFiltersValues,
            dateStart: moment(imperativeFiltersValues.dateStart).format(
              'YYYY-MM-DD HH:mm:ss'
            ),
            dateEnd: moment(imperativeFiltersValues.dateEnd).format(
              'YYYY-MM-DD HH:mm:ss'
            ),
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
