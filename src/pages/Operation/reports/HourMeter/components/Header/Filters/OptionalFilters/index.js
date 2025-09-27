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
import { SelectEquipamentosClassification } from '@/components/Filter/Selects/SelectEquipamentosClassification'
import { ReportSelectEquipmentsType } from '@/components/report/Selects/ReportSelectEquipmentsType'
import { ReportSelectOperator } from '@/components/report/Selects/ReportSelectOperator'
import { ReportSelectActivity } from '@/components/report/Selects/ReportSelectActivity'
import { ReportSelectShift } from '@/components/report/Selects/ReportSelectShift'
import { ReportSelectEquipmentsModel } from '@/components/report/Selects/ReportSelectEquipmentsModel'
import { ReportSelectGenerics } from '@/components/report/Selects/ReportSelectGenerics'

export const OptionalFilters = () => {
  const appcontext = useContext(ReportContext)
  const { ResetOptionalFilters } = appcontext

  console.log(appcontext, 'appcontext')

  return (
    <Collapsable titleId={'collapse.optional.filters'}>
      <Row>
        <Toolbar>
          <ResetButton onClick={ResetOptionalFilters} />
        </Toolbar>
        <Selectors>
          <FilterForm context={appcontext}>
            <FilterItem name={'EquipamentoClassificacao'}>
              <SelectEquipamentosClassification allowSelectAll />
            </FilterItem>
            <FilterItem name={'Frente'}>
              <ReportSelectActivity allowSelectAll />
            </FilterItem>
            <FilterItem name={'Turno'}>
              <ReportSelectShift allowSelectAll />
            </FilterItem>
            <FilterItem name={'EquipamentoModelo'}>
              <ReportSelectEquipmentsModel allowSelectAll />
            </FilterItem>
            <FilterItem name={'Operador'}>
              <ReportSelectOperator allowSelectAll />
            </FilterItem>
            <FilterItem name={'Turma'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'EquipamentoTipo'}>
              <ReportSelectEquipmentsType allowSelectAll />
            </FilterItem>
            <FilterItem name={'Equipamento'}>
              <ReportSelectEquipmentsTag allowSelectAll />
            </FilterItem>
          </FilterForm>
        </Selectors>
      </Row>
    </Collapsable>
  )
}
