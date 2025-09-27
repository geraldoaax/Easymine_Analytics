import React, { useContext, useEffect } from 'react'
import { Row, Form, Typography } from 'antd'
import moment from 'moment'

import { ReportContext } from '../../../../Context/ReportContext'
import {
  OptionalFilterItem as FilterItem,
  OptionalFilterForm as FilterForm,
} from '@/components/OptionalFilterForm'
import { Collapsable } from '@/components/Collapsable'
import { ResetButton } from '@/components/ResetButton'
import { ReportSelectGenericsRange } from '@/components/report/Selects/ReportSelectGenericsRange'
import SelectMultipleBase from '@/components/SelectMultipleBase'
import { Toolbar } from './components/Toolbar'
import { Selectors } from './components/Selectors'
import styles from './index.less'

const { Text } = Typography

export const OptionalFilters = () => {
  const [form] = Form.useForm()
  const appcontext = useContext(ReportContext)
  const {
    ResetOptionalFilters,
    imperativeFiltersValues,
    usePeriods,
  } = appcontext

  useEffect(() => {
    form.setFields([
      {
        name: 'dailyDateStart',
        value: moment(imperativeFiltersValues.dateStart),
      },
      { name: 'dailyDateEnd', value: moment(imperativeFiltersValues.dateEnd) },
    ])
  }, [imperativeFiltersValues.dateStart, imperativeFiltersValues.dateEnd])

  return (
    <Collapsable titleId={'collapse.optional.filters'}>
      <Row>
        <Toolbar>
          <ResetButton
            onClick={() => {
              ResetOptionalFilters()
              form.setFields([
                { name: 'tbuTbs', value: -1 },
                {
                  name: 'dailyDateStart',
                  value: moment(
                    imperativeFiltersValues.dateStart,
                    'YYYY-MM-DD HH:mm:ss'
                  ),
                },
                {
                  name: 'dailyDateEnd',
                  value: moment(
                    imperativeFiltersValues.dateEnd,
                    'YYYY-MM-DD HH:mm:ss'
                  ),
                },
              ])
            }}
          />
        </Toolbar>

        <Selectors>
          <FilterForm context={appcontext}>
            <FilterItem name="EspecMaterial">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="Origem">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="Destino">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="Periodo" hidden={!usePeriods}>
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="Turno">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="Turma">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="CentroCustoClassificacao">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="EquipamentoProprietario">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="TipoAtividade">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="EquipamentoModelo">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="Tag">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="Material">
              <SelectMultipleBase style={{ minWidth: '200px' }} />
            </FilterItem>

            <FilterItem name="DmtCheio">
              <ReportSelectGenericsRange allowSelectAll />
            </FilterItem>
          </FilterForm>
        </Selectors>
      </Row>
    </Collapsable>
  )
}
