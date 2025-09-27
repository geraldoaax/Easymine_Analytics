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
import { Toolbar } from './components/Toolbar'
import { Selectors } from './components/Selectors'
import { ReportSelectOperator } from '@/components/report/Selects/ReportSelectOperator'
import { ReportSelectOrigen } from '@/components/report/Selects/ReportSelectOrigen'
import { ReportSelectShift } from '@/components/report/Selects/ReportSelectShift'
import { ReportSelectMaterial } from '@/components/report/Selects/ReportSelectMaterial'
import { ReportSelectCenterCustClassification } from '@/components/report/Selects/ReportSelectCenterCustClassification'
import { ReportSelectDestiny } from '@/components/report/Selects/ReportSelectDestiny'
import { ReportSelectGenerics } from '@/components/report/Selects/ReportSelectGenerics'
import { ReportSelectGenericsRange } from '@/components/report/Selects/ReportSelectGenericsRange'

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
            <FilterItem name={'viagem_incontinente'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'DistanciaContigenciada'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'DistanciaCheioMetros'}>
              <ReportSelectGenericsRange allowSelectAll />
            </FilterItem>
            <FilterItem name={'EquipamentoID'}>
              <ReportSelectEquipmentsTag allowSelectAll />
            </FilterItem>
            <FilterItem name={'OperadorID'}>
              <ReportSelectOperator allowSelectAll />
            </FilterItem>
            <FilterItem name={'EquipamentoCargaID'}>
              <ReportSelectEquipmentsTag allowSelectAll />
            </FilterItem>
            <FilterItem name={'OrigemID'}>
              <ReportSelectOrigen allowSelectAll />
            </FilterItem>
            <FilterItem name={'DestinoID'}>
              <ReportSelectDestiny allowSelectAll />
            </FilterItem>
            <FilterItem name={'TurnoID'}>
              <ReportSelectShift allowSelectAll />
            </FilterItem>
            <FilterItem name={'MaterialID'}>
              <ReportSelectMaterial allowSelectAll />
            </FilterItem>
            <FilterItem name={'CentroCustoClassificacaoID'}>
              <ReportSelectCenterCustClassification allowSelectAll />
            </FilterItem>
          </FilterForm>
        </Selectors>
      </Row>
    </Collapsable>
  )
}
