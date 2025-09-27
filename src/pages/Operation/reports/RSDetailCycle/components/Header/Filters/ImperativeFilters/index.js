import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, DatePicker, notification } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import moment from 'moment'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'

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
import SelectMultipleEquipmentTag from '@/components/Equipments/SelectMultipleEquipmentTag'
import SelectMultipleEquipmentClassification from '@/components/Equipments/SelectMultipleEquipmentClassification'
import SelectMultipleUserSectors from '@/components/Users/SelectMultipleUserSectors'
import SelectMultipleMaterialType from '@/components/SelectMultipleMaterialType'
import SelectMultipleSourceForActivity from '@/components/Activitys/SelectMultipleSourceForActivity'
import SelectMultipleDestinyForActivity from '@/components/Activitys/SelectMultipleDestinyForActivity'
import SelectMultipleCostCenterClassification from '@/components/SelectMultipleCostCenterClassification'
import { InputNumber } from '@/components/Input/InputNumber'
import SelectMultipleShift from '@/components/Users/SelectMultipleShift'
import SelectMultipleTeam from '@/components/Users/SelectMultipleTeam'
import SelectMultipleEquipmentsProprietary from '@/components/Equipments/SelectMultipleEquipmentsProprietary'
import SelectMultipleUserOperator from '@/components/Users/SelectMultipleUserOperator'
import SelectMultipleEquipmentsModel from '@/components/Equipments/SelectMultipleEquipmentsModel'
import { Input } from '@/components/Input'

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
                style={{ width: 200 }}
              />
            </FormItem>

            <FormItem name="dateEnd">
              <DatePicker
                showTime={true}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
                status={error ? 'error' : ''}
                style={{ width: 200 }}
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

            <FormItem name="proprietarioID">
              <SelectMultipleEquipmentsProprietary
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                EquipamentoClassificacaoID={
                  imperativeFiltersValues?.equipamentoClassificacaoID || -1
                }
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="frotaTransporteID">
              <SelectMultipleEquipmentsModel
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                EquipamentoClassificacaoID={24}
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="equipamentoID">
              <SelectMultipleEquipmentTag
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                filterEquipmentClassificationID={
                  imperativeFiltersValues?.equipamentoClassificacaoID || -1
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

            <FormItem name="equipamentoCargaID">
              <SelectMultipleEquipmentTag
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                filterEquipmentClassificationID={22}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="tipoAtividadeID">
              <SelectMultipleCostCenterClassification
                style={{ minWidth: 200 }}
                extraOption={{ value: -2, label: '-' }}
              />
            </FormItem>

            <FormItem name="materialID">
              <SelectMultipleMaterialType
                extraOption={{ value: -2, label: '-' }}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="origemID">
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

            <FormItem name="destinoID">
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

            <FormItem name="dmtCheioInicial">
              <InputNumber
                negative
                showNegativeInfinity
                containerStyle={{ minWidth: 190 }}
              />
            </FormItem>

            <FormItem name="dmtCheioFinal">
              <InputNumber
                showPositiveInfinity
                containerStyle={{ minWidth: 190 }}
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

            <FormItem name="cicloID">
              <Input
                replacers={[
                  { searchValue: /[^a-zA-Z0-9-]/g, replaceValue: '' },
                ]}
                stringMethods={['toUpperCase']}
                style={{ minWidth: 200 }}
                allowClear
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
            id: 'report.title.export.DetailCycle',
          })}
          type={'DetailCycle'}
          parameters={{
            dateStart,
            dateEnd,
            ...getFilters(),
          }}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
