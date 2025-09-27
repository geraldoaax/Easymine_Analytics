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
            <FilterItem name={'EquipamentoID'}>
              <ReportSelectEquipmentsTag allowSelectAll />
            </FilterItem>
            <FilterItem name={'EquipamentoID'}>
              <ReportSelectEquipmentsTag allowSelectAll />
            </FilterItem>
          </FilterForm>
        </Selectors>
      </Row>
    </Collapsable>
  )
}
