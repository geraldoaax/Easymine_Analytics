import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, DatePicker, notification } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import moment from 'moment'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'
import { useSelector } from 'dva'

import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ActionButtons } from './Components/ActionButtons'
import { SearchButton } from '@/components/SearchButton'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'
import SelectMultipleUserSectors from '@/components/Users/SelectMultipleUserSectors'
import SelectMultipleEquipmentClassification from '@/components/Equipments/SelectMultipleEquipmentClassification'
import SelectAppropriationsType from '@/components/SelectAppropriationsType'
import SelectMultipleEquipmentsProprietary from '@/components/Equipments/SelectMultipleEquipmentsProprietary'
import SelectMultipleEquipmentsModel from '@/components/Equipments/SelectMultipleEquipmentsModel'
import SelectMultipleEquipmentTag from '@/components/Equipments/SelectMultipleEquipmentTag'
import SelectMultipleShift from '@/components/Users/SelectMultipleShift'
import SelectMultipleTeam from '@/components/Users/SelectMultipleTeam'
import SelectMultipleUserOperator from '@/components/Users/SelectMultipleUserOperator'

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'

export const ImperativeFilters = () => {
  const [error, setError] = useState(false)

  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
  } = appcontext
  const { dateStart, dateEnd } = imperativeFiltersValues
  const currentUser = useSelector(state => state.user.currentUser)
  const userid = currentUser.UsuarioID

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

            <FormItem name="TypeID">
              <SelectAppropriationsType />
            </FormItem>

            <FormItem name="SetorID">
              <SelectMultipleUserSectors style={{ minWidth: 200 }} />
            </FormItem>

            <FormItem name="equipmentClassificationID">
              <SelectMultipleEquipmentClassification
                SetorID={imperativeFiltersValues?.SetorID || -1}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="proprietarioID">
              <SelectMultipleEquipmentsProprietary
                SetorID={imperativeFiltersValues?.setorID || -1}
                EquipamentoClassificacaoID={
                  imperativeFiltersValues?.classificacaoID || -1
                }
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="frotaTransporteID">
              <SelectMultipleEquipmentsModel
                SetorID={imperativeFiltersValues?.setorID || -1}
                EquipamentoClassificacaoID={24}
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="equipamentoID">
              <SelectMultipleEquipmentTag
                SetorID={imperativeFiltersValues?.setorID || -1}
                filterEquipmentClassificationID={
                  imperativeFiltersValues?.equipmentClassificationID || -1
                }
                filterEquipmentOwnerID={
                  imperativeFiltersValues?.proprietarioID || -1
                }
                filterEquipmentModelID={
                  imperativeFiltersValues?.frotaTransporteID || -1
                }
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="turnoID">
              <SelectMultipleShift style={{ minWidth: 200 }} />
            </FormItem>

            <FormItem name="turmaID">
              <SelectMultipleTeam style={{ minWidth: 200 }} />
            </FormItem>

            <FormItem name="operadorID">
              <SelectMultipleUserOperator style={{ minWidth: 200 }} />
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
            id: 'report.title.export.appropriations',
          })}
          type={'Appropriations'}
          parameters={{
            ...imperativeFiltersValues,
            userid,
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
