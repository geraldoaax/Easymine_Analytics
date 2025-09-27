import React, { useContext } from 'react'
import { Row } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import {
  OptionalFilterItem as FilterItem,
  OptionalFilterForm as FilterForm,
} from '@/components/OptionalFilterForm'
import { Collapsable } from '@/components/Collapsable'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'
import { Toolbar } from './components/Toolbar'
import { Selectors } from './components/Selectors'
import { ReportSelectGenerics } from '@/components/report/Selects/ReportSelectGenerics'

export const OptionalFilters = () => {
  const appcontext = useContext(ReportContext)
  const { ResetOptionalFilters, imperativeFiltersValues, Search } = appcontext

  return (
    <Collapsable titleId={'collapse.optional.filters'}>
      <Row>

        <Toolbar>
          <ResetButton onClick={ResetOptionalFilters} />
        </Toolbar>

        <Selectors>
          <FilterForm context={appcontext} >
            <FilterItem name={'Origem'} >
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>

            <FilterItem name={'Destino'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>

            <FilterItem name={'PlanoFogo'}>
              <ReportSelectGenerics allowSelectAl />
            </FilterItem>

            <FilterItem name={'TipoAtividade'}>
              <ReportSelectGenerics allowSelectAll />
            </FilterItem>

            <FilterItem name={'Material'}>
              <ReportSelectGenerics allowSelectAl />
            </FilterItem>
          </FilterForm>          
        </Selectors>

      </Row>
    </Collapsable>
  )
}
