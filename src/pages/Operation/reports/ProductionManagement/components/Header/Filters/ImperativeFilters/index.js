import React, { useContext } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, DatePicker, Select } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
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

export const ImperativeFilters = () => {
  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
    dailyDates,
  } = appcontext

  const { dateStart, dateEnd, tbuTbs } = imperativeFiltersValues

  return (
    <Col className={styles.Container}>
      <Row gutter={20}>
        <Toolbar>
          <ResetButton onClick={ResetImperativeFilters} disabled={loading} />
        </Toolbar>
        <Selectors>
          <Form context={appcontext}>
            <FormItem name={'dateStart'}>
              <DatePicker
                showTime
                allowClear={false}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.start.placeholder' })}
              />
            </FormItem>

            <FormItem name="dateEnd">
              <DatePicker
                showTime
                allowClear={false}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
              />
            </FormItem>

            <FormItem name="tbuTbs">
              <Select
                options={[
                  { label: 'TBS', value: 'TBS' },
                  { label: 'TBU', value: 'TBU' },
                ]}
                style={{ minWidth: '200px' }}
              />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      <ActionButtons>
        <SearchButton loading={loading} disabled={loading} onClick={Search} />
        <ExportButton
          description={formatMessage({
            id: 'report.title.export.productionManagement',
          })}
          type={'ProductionManagement'}
          parameters={{
            dateStart,
            dateEnd,
            tipo: tbuTbs,
            ...dailyDates,
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
    </Col>
  )
}
