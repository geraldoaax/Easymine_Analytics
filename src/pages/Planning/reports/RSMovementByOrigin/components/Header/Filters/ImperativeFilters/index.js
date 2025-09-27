import React, { useContext } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Select, notification } from 'antd'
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
import CustomSelectSource from './Components/CustomSelectSource'
import CheckboxCurrentMovement from './Components/CheckboxCurrentMovement'

import { REPORT_TYPE_ID, TITLE_ID } from '../../../../Settings/Constants'

export const ImperativeFilters = () => {
  const appContext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
  } = appContext

  function handleSearch() {
    if (
      !imperativeFiltersValues.currentMovement &&
      !imperativeFiltersValues.Origem
    ) {
      notification.error({
        message: '',
        description: formatMessage({
          id: 'activity.select.validationSource',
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
            <FormItem name="Tipo">
              <Select
                style={{ minWidth: 150 }}
                options={[
                  {
                    label: formatMessage({ id: 'expressions.Detailed' }),
                    value: 'DETALHADO',
                  },
                  {
                    label: formatMessage({ id: 'expressions.Summarized' }),
                    value: 'RESUMIDO',
                  },
                ]}
              />
            </FormItem>

            <FormItem name="currentMovement">
              <CheckboxCurrentMovement />
            </FormItem>

            <FormItem
              name="Origem"
              hidden={imperativeFiltersValues.currentMovement}
            >
              <CustomSelectSource />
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
            Tipo: imperativeFiltersValues.Tipo,
            Origem: imperativeFiltersValues.currentMovement
              ? -1
              : imperativeFiltersValues.Origem,
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
    </Col>
  )
}
