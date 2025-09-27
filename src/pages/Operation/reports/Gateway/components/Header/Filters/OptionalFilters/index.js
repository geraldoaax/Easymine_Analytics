import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Button } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import {
  OptionalFilterItem as FilterItem,
  OptionalFilterForm as FilterForm,
} from '@/components/OptionalFilterForm'
import { ReportSelectEquipmentsTag } from '@/components/report/Selects/ReportSelectEquipmentsTag'
import { Collapsable } from '@/components/Collapsable'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'
import { Toolbar } from './components/Toolbar'
import { Selectors } from './components/Selectors'
import { ReportSelectEquipmentsType } from '@/components/report/Selects/ReportSelectEquipmentsType'
import { ReportSelectActivity } from '@/components/report/Selects/ReportSelectActivity'
import { ReportSelectOccurrence } from '@/components/report/Selects/ReportSelectOccurrence'
import { ReportSelectOperator } from '@/components/report/Selects/ReportSelectOperator'

export const OptionalFilters = () => {
  const appcontext = useContext(ReportContext)
  const { ResetOptionalFilters } = appcontext

  return (
    <Collapsable titleId={'collapse.optional.filters'}>
      <Row>
        <Toolbar>
          <ResetButton onClick={ResetOptionalFilters} />
        </Toolbar>
        <Selectors>
          <FilterForm context={appcontext}>
            <FilterItem name={'EquipamentoID'}>
              <ReportSelectEquipmentsTag allowSelectAll />
            </FilterItem>
          </FilterForm>
          <FilterForm context={appcontext}>
            <FilterItem name={'EquipamentoTipoID'}>
              <ReportSelectEquipmentsType allowSelectAll />
            </FilterItem>
          </FilterForm>
          <FilterForm context={appcontext}>
            <FilterItem name={'FrenteID'}>
              <ReportSelectActivity allowSelectAll />
            </FilterItem>
          </FilterForm>
          <FilterForm context={appcontext}>
            <FilterItem name={'OcorrenciaID'}>
              <ReportSelectOccurrence allowSelectAll />
            </FilterItem>
          </FilterForm>
          <FilterForm context={appcontext}>
            <FilterItem name={'OperadorID'}>
              <ReportSelectOperator allowSelectAll />
            </FilterItem>
          </FilterForm>
        </Selectors>
      </Row>
    </Collapsable>
  )
}
