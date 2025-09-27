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
import { SelectEquipmentsTag } from '@/components/Filter/Selects/SelectEquipmentsTag'
import { SelectEquipmentsType } from '@/components/Filter/Selects/SelectEquipmentsType'
import { SelectShift } from '@/components/Filter/Selects/SelectShift'
import { SelectArea } from '@/components/Filter/Selects/SelectArea'
import { SelectEquipmentsModel } from '@/components/Filter/Selects/SelectEquipmentsModel'
import { SelectTrackingType } from '@/components/Filter/Selects/SelectTrackingType'
import SelectTypesMaterialSupply from '@/components/Fuel/SelectTypesMaterialSupply'
import { ReportSelect } from '@/components/Fuel/report/ReportSelect'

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
            <FilterItem name={'TanqueLocalDescricao'}>
              <ReportSelect allowSelectAll placeholder={formatMessage({ id: 'field.supply.point' })} />
            </FilterItem>
            <FilterItem name={'MaterialTipoDescricao'}>
              <ReportSelect allowSelectAll placeholder={formatMessage({ id: 'field.material.type' })} />
            </FilterItem>
            <FilterItem name={'MaterialDescricao'}>
              <ReportSelect allowSelectAll placeholder={formatMessage({ id: 'field.material' })} />
            </FilterItem>

          </FilterForm>
        </Selectors>
      </Row>
    </Collapsable>
  )
}
