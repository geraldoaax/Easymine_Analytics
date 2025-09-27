import React, { useContext } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, notification } from 'antd'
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

import { REPORT_TYPE_ID, TITLE_ID } from '../../../../Settings/Constants'
import SelectStack from '@/components/SelectStack'

export const ImperativeFilters = () => {
  const appContext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
  } = appContext

  function handleSearch() {
    if (!imperativeFiltersValues.PilhaID) {
      notification.error({
        message: '',
        description: formatMessage({
          id: 'dashboard.filter.stack.placeholder',
        }),
      })
      return
    }
    Search()
  }

  return (
    <Col className={styles.Container}>
      <Row gutter={20}>
        <Toolbar>
          <ResetButton onClick={ResetImperativeFilters} disabled={loading} />
        </Toolbar>
        <Selectors>
          <Form context={appContext}>
            <FormItem name="PilhaID">
              <SelectStack style={{ minWidth: '200px' }} />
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
          description={formatMessage({ id: TITLE_ID })}
          type={REPORT_TYPE_ID}
          parameters={{
            PilhaID: imperativeFiltersValues.PilhaID,
          }}
          loading={loading}
          disabled={loading || !imperativeFiltersValues.PilhaID}
        />
      </ActionButtons>
    </Col>
  )
}
