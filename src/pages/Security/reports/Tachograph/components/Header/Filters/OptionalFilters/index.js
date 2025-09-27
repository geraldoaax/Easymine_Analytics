import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Button } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import {
  OptionalFilterItem as FilterItem,
  OptionalFilterForm as FilterForm,
} from '@/components/OptionalFilterForm'

import { ReportSelectShift } from '@/components/report/Selects/ReportSelectShift'
import { ReportSelectEquipmentsTracking } from "@/components/report/Selects/ReportSelectEquipmentsTracking"
import { ReportSelectEquipmentsModel } from '@/components/report/Selects/ReportSelectEquipmentsModel'
import { ReportSelectEquipmentsType } from '@/components/report/Selects/ReportSelectEquipmentsType'
import { ReportSelectEquipmentsClassification } from '@/components/report/Selects/ReportSelectEquipmentsClassification'

import { Collapsable } from '@/components/Collapsable'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'
import { Toolbar } from './components/Toolbar'
import { Selectors } from './components/Selectors'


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
            <FilterItem name="Turno">
              <ReportSelectShift />
            </FilterItem>
            <FilterItem name="EquipamentoTipoRastreamento">
              <ReportSelectEquipmentsTracking />
            </FilterItem>
            <FilterItem name="EquipamentoModelo">
              <ReportSelectEquipmentsModel />
            </FilterItem>
            <FilterItem name="EquipamentoTipo">
              <ReportSelectEquipmentsType />
            </FilterItem>
            <FilterItem name="EquipamentoClassificacao">
              <ReportSelectEquipmentsClassification />
            </FilterItem>
          </FilterForm>
        </Selectors>
      </Row>
    </Collapsable>
  )
}
