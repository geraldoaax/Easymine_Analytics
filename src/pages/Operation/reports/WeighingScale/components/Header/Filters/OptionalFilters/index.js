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
import { ReportSelectOperator } from '@/components/report/Selects/ReportSelectOperator'
import { ReportSelectGenericsNumber } from '@/components/report/Selects/ReportSelectGenericsNumber'
import { ReportSelectGenerics } from '@/components/report/Selects/ReportSelectGenerics'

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
            <FilterItem name={'OperadorID'}>
              <ReportSelectOperator allowSelectAll />
            </FilterItem>
            <FilterItem name={'TurnoID'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'FrotaID'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'FrenteID'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'OrigemID'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'DestinoID'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'FrenteTipoID'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'EspecificacaoMaterialID'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'MaterialID'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'EquipamentoCargaID'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>
            <FilterItem name={'OperadorCargaID'}>
              <ReportSelectOperator allowSelectAll />
            </FilterItem>
          </FilterForm>
        </Selectors>
      </Row>
    </Collapsable>
  )
}
