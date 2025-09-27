import { ResetButton } from '@/components/ResetButton'
import { Col, notification, Row, Typography } from 'antd'
import moment from 'moment'
import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { ReportContext } from '../../../../Context/ReportContext'
import styles from './index.less'

import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'
import {
  ImperativeFilterForm as Form,
  ImperativeFilterItem as FormItem,
} from '@/components/ImperativeFilterForm'
import { SearchButton } from '@/components/SearchButton'
import { ActionButtons } from './Components/ActionButtons'
import { Selectors } from './Components/Selectors'
import { Toolbar } from './Components/Toolbar'
import { SelectStackWithBreak } from '@/components/Selects/SelectStackWithBreak'

const { Text } = Typography

export const ImperativeFilters = () => {
  const [error, setError] = useState(false)
  const appcontext = useContext(ReportContext)

  const {
    ResetImperativeFilters,
    Search,
    loading,
    getFilters,
    imperativeFiltersValues,
  } = appcontext
  // const { PilhaDeID : stackFromId,PilhaParaID:stackToId } = imperativeFiltersValues

  const { PilhaID } = imperativeFiltersValues

  const handleSearch = () => {
    setError(false)
    if (!PilhaID) {
      setError(true)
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
          <Form context={appcontext}>
            <FormItem name="PilhaID" label={formatMessage({ id: 'stack.label.pile' })}>
              <SelectStackWithBreak
                // done={true}
                style={{ minWidth: 200 }}
                status={error ? 'error' : undefined}
                onFocus={() => setError(false)}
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
            id: 'report.title.rSProductionStackContents',
          })}
          type="ProductionStackContents"
          parameters={{
            ...getFilters({ replaceNulls: false }),
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
    </Col>
  )
}
