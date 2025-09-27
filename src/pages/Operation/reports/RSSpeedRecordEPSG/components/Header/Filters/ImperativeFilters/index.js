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

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import SelectMultipleUserSectors from '@/components/Users/SelectMultipleUserSectors'
import SelectMultipleEquipmentClassification from '@/components/Equipments/SelectMultipleEquipmentClassification'
import SelectMultipleEquipmentsModel from '@/components/Equipments/SelectMultipleEquipmentsModel'
import SelectMultipleEquipmentTag from '@/components/Equipments/SelectMultipleEquipmentTag'
import SelectMultipleSourceForActivity from '@/components/Activitys/SelectMultipleSourceForActivity'
import SelectMultipleDestinyForActivity from '@/components/Activitys/SelectMultipleDestinyForActivity'
import SelectMultipleUserOperator from '@/components/Users/SelectMultipleUserOperator'
import SelectMultipleShift from '@/components/Users/SelectMultipleShift'
import SelectMultipleTeam from '@/components/Users/SelectMultipleTeam'
import SelectMultipleOccurrenceType from '@/components/Occurrences/SelectMultipleOccurrenceType'
import { InputNumber } from '@/components/Input/InputNumber'


export const ImperativeFilters = () => {
  const [error, setError] = useState(false)

  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
    getFilters,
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

            <FormItem name="equipamentoSetorID">
              <SelectMultipleUserSectors style={{ minWidth: 200 }} />
            </FormItem>

            <FormItem name="equipamentoClassificacaoID">
              <SelectMultipleEquipmentClassification
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="equipamentoID">
              <SelectMultipleEquipmentTag
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                filterEquipmentClassificationID={
                  imperativeFiltersValues?.equipamentoClassificacaoID || -1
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

            <FormItem name="frotaTransporteID">
              <SelectMultipleEquipmentsModel
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                EquipamentoClassificacaoID={24}
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem>


            <FormItem name="ocorrenciaTipoID">
              <SelectMultipleOccurrenceType
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="frenteLocalOrigemID">
              <SelectMultipleSourceForActivity
                allowClear={false}
                allowSelectAll
                CentroCustoClassificacaoID={
                  imperativeFiltersValues?.tipoAtividadeID || -1
                }
                extraOption={{ value: -2, label: '-' }}
                style={{ minWidth: 200 }}
              />
            </FormItem>



            <FormItem name="frenteLocalDestinoID">
              <SelectMultipleDestinyForActivity
                allowSelectAll
                allowClear={false}
                extraOption={{ value: -2, label: '-' }}
                CentroCustoClassificacaoID={
                  imperativeFiltersValues?.tipoAtividadeID || -1
                }
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="operadorID">
              <SelectMultipleUserOperator style={{ minWidth: 200 }} />
            </FormItem>

            <FormItem name="velocidadeInicial">
              <InputNumber
                negative
                showNegativeInfinity
                containerStyle={{ minWidth: 190 }}
              />
            </FormItem>

            <FormItem name="velocidadeFinal">
              <InputNumber
                showPositiveInfinity
                containerStyle={{ minWidth: 190 }}
              />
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
            id: 'report.title.speedRecordEPSG',
          })}
          type={'SpeedRecordEPSG'}
          parameters={{
            dateStart, 
            dateEnd,
            ...getFilters(),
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
