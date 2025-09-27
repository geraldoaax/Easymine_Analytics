import { ResetButton } from '@/components/ResetButton'
import { Col, DatePicker, notification, Row } from 'antd'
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

import SelectMaterialSpecification from '@/components/Material/SelectMaterialSpecification'
import SelectMaterialType from '@/components/SelectMaterialType'
import SelectSourceForActivity from '@/components/Activitys/SelectSourceForActivity'
import SelectDestinyForActivity from '@/components/Activitys/SelectDestinyForActivity'
import SelectMiningFrontCut from '@/components/Activitys/SelectMiningFrontCut'
import SelectCenterCostClassification from '@/components/SelectCenterCostClassification'

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'

export const ImperativeFilters = () => {
  const [error, setError] = useState(false)

  const appcontext = useContext(ReportContext)

  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
    getFilters,
  } = appcontext
  const { dateStart, dateEnd } = imperativeFiltersValues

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

            <FormItem name="TipoAtividadeID">
              <SelectCenterCostClassification
                allowSelectAll
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="EspecificacaoMaterialID">
              <SelectMaterialSpecification
                extraOption={{ value: -2, label: '-' }}
                allowSelectAll
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="MaterialID">
              <SelectMaterialType
                allowSelectAll
                style={{ minWidth: 200 }}
                EspMaterialID={imperativeFiltersValues?.EspecificacaoMaterialID}
              />
            </FormItem>

            <FormItem name="OrigemID">
              <SelectSourceForActivity
                allowClear={false}
                allowSelectAll
                CentroCustoClassificacaoID={
                  imperativeFiltersValues?.TipoAtividadeID
                }
                MaterialID={
                  imperativeFiltersValues?.MaterialID === -1
                    ? undefined
                    : imperativeFiltersValues?.MaterialID
                }
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="DestinoID">
              <SelectDestinyForActivity
                allowSelectAll
                allowClear={false}
                CentroCustoClassificacaoID={
                  imperativeFiltersValues?.TipoAtividadeID
                }
                MaterialID={imperativeFiltersValues?.MaterialID}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="Parametro1">
              <SelectMiningFrontCut
                allowSelectAll
                style={{ minWidth: 200 }}
                OrigemID={imperativeFiltersValues?.OrigemID}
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
            id: 'report.title.rSProductionWithContents',
          })}
          type="ProductionWithContentsFull"
          parameters={{
            dateStart,
            dateEnd,
            ...getFilters({ replaceNulls: false }),
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
