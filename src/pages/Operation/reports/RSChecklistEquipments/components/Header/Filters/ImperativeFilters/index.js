import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, DatePicker, notification, Select } from 'antd'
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
import { InputNumber } from '@/components/Input/InputNumber'
import SelectMultipleEquipmentsModel from '@/components/Equipments/SelectMultipleEquipmentsModel'
import { Input } from '@/components/Input'
import SelectMultipleEquipmentType from '@/components/Equipments/SelectMultipleEquipmentType'
import SelectMultipleEquipmentsProprietary from '@/components/Equipments/SelectMultipleEquipmentsProprietary'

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

            <FormItem name="setorID">
              <SelectMultipleUserSectors style={{ minWidth: 200 }} />
            </FormItem>

            <FormItem name="equipamentoClassificacaoID">
              <SelectMultipleEquipmentClassification
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="equipamentoTipoID">
              <SelectMultipleEquipmentType
                style={{ minWidth: 207 }}
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                EquipamentoClassificacaoID={
                  imperativeFiltersValues?.equipamentoClassificacaoID || -1
                }
              />
            </FormItem>


            <FormItem name="equipamentoModeloID">
              <SelectMultipleEquipmentsModel
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                EquipamentoClassificacaoID={imperativeFiltersValues?.equipamentoClassificacaoID || -1}
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="proprietarioID">
              <SelectMultipleEquipmentsProprietary
                SetorID={imperativeFiltersValues?.setorID || -1}
                EquipamentoClassificacaoID={
                  imperativeFiltersValues?.equipamentoClassificacaoID || -1
                }
                EquipamentoTipoID={
                  imperativeFiltersValues?.equipamentoTipoID || -1
                }
                // EquipamentoModeloID={
                //   imperativeFiltersValues?.equipamentoModeloID || -1
                // }
                style={{ minWidth: 207 }}
              />
            </FormItem>

            <FormItem name="equipamentoID">
              <SelectMultipleEquipmentTag
                SetorID={imperativeFiltersValues?.setorID || -1}
                filterEquipmentClassificationID={
                  imperativeFiltersValues?.equipamentoClassificacaoID || -1
                }
                filterEquipmentOwnerID={
                  imperativeFiltersValues?.proprietarioID || -1
                }
                filterEquipmentModelID={
                  imperativeFiltersValues?.equipamentoModeloID || -1
                }
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="horimetroInicial">
              <InputNumber
                negative
                showNegativeInfinity
                containerStyle={{ minWidth: 190 }}
              />
            </FormItem>

            <FormItem name="horimetroFinal">
              <InputNumber
                showPositiveInfinity
                containerStyle={{ minWidth: 190 }}
              />
            </FormItem>

            <FormItem name="situacao">
                <Select
                  className={styles.inputStyle}
                  size="default"
                  style={{ minWidth: 200 }}
                >
                  <Option value={-1}>{formatMessage({ id: 'expressions.all' }).toUpperCase()}</Option>
                  <Option value={true}>{formatMessage({ id: 'supplyChecklist.ok' })}</Option>
                  <Option value={false}>
                    {formatMessage({
                      id: 'supplyChecklist.nok',
                    })}
                  </Option>
                </Select>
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
            id: 'report.title.checklistEquipment',
          })}
          type={'EquipmentChecklist'}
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
