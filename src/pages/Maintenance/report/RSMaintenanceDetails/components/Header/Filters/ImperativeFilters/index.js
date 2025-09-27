// #region import libs
import React, { useContext, useEffect, useState } from 'react'
import { Row, Col, DatePicker, notification } from 'antd'
import { formatMessage } from 'umi'
import moment from 'moment'
// #end region import libs

// #region import components
import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ResetButton } from '@/components/ResetButton'
import { SearchButton } from '@/components/SearchButton'
import { ActionButtons } from './Components/ActionButtons'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'
import SelectMultipleEquipmentTag from '@/components/Equipments/SelectMultipleEquipmentTag'
import SelectMultipleEquipmentType from '@/components/Equipments/SelectMultipleEquipmentType'
// #end region components

// #region import configs
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { REPORT_TYPE_ID, TITLE_ID } from '../../../../Settings/Constants'
import { ReportContext } from '../../../../Context/ReportContext'
import styles from './index.less'
import SelectMultipleUserSectors from '@/components/Users/SelectMultipleUserSectors'
import SelectMultipleEquipmentClassification from '@/components/Equipments/SelectMultipleEquipmentClassification'
import SelectMultipleEquipmentsProprietary from '@/components/Equipments/SelectMultipleEquipmentsProprietary'
import SelectMultipleEquipmentsModel from '@/components/Equipments/SelectMultipleEquipmentsModel'
import SelectMultipleShift from '@/components/Users/SelectMultipleShift'
import SelectMultipleTeam from '@/components/Users/SelectMultipleTeam'
import SelectMultipleUserOperator from '@/components/Users/SelectMultipleUserOperator'
import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

// #end region configs

export const ImperativeFilters = () => {
  const [dateError, setDateError] = useState(false)
  const appContext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFiltersValues,
    getFilters,
  } = appContext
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
    setDateError(false)
    if (moment(dateStart).isAfter(moment(dateEnd))) {
      setDateError(true)
      return false
    }
    return true
  }

  useEffect(() => {
    validateDates()
  }, [dateStart, dateEnd])

  return (
    // <Collapsable titleId={'collapse.imperative.filters'} open>
    <Col className={styles.Container}>
      <Row gutter={20}>
        <Toolbar>
          <ResetButton onClick={ResetImperativeFilters} disabled={loading} />
        </Toolbar>
        <Selectors>
          <Form context={appContext}>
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
                status={dateError ? 'error' : ''}
              />
            </FormItem>


            <FormItem name="setorID">
              <SelectMultipleUserSectors style={{ minWidth: 200 }} />
            </FormItem>

            <FormItem name="equipamentoClassificacaoID">
              <SelectMultipleEquipmentClassification
                setorID={imperativeFiltersValues?.setorID || -1}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="proprietarioID">
              <SelectMultipleEquipmentsProprietary
                setorID={imperativeFiltersValues?.setorID || -1}
                EquipamentoClassificacaoID={
                  imperativeFiltersValues?.classificacaoID || -1
                }
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem>


            <FormItem name="equipamentoTipoID">
              <SelectMultipleEquipmentType style={{ minWidth: 207 }} />
            </FormItem>

            <FormItem name="equipamentoModeloID">
              <SelectMultipleEquipmentsModel
                setorID={imperativeFiltersValues?.setorID || -1}
                //EquipamentoClassificacaoID={24}
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="equipamentoID">
              <SelectMultipleEquipmentTag
                style={{ minWidth: 207 }}
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                filterEquipmentClassificationID={
                  imperativeFiltersValues?.equipamentoClassificacaoID || -1
                }
                filterEquipmentOwnerID={
                  imperativeFiltersValues?.proprietarioID || -1
                }
                filterEquipmentTypeID={
                  imperativeFiltersValues.equipamentoTipoID || -1
                }
              />
            </FormItem>

            <FormItem name="turnoID">
              <SelectMultipleShift style={{ minWidth: 200 }} />
            </FormItem>

            <FormItem name="turmaID">
              <SelectMultipleTeam style={{ minWidth: 200 }} />
            </FormItem>

            {/* <FormItem name="operadorID">
              <SelectMultipleUserOperator style={{ minWidth: 200 }} />
            </FormItem> */}

            <FormItem name="detalhada">

                <SelectGenerics
                options={[
                  { label: formatMessage({ id: 'expressions.all' }).toUpperCase(), value: -1 },
                  { label: formatMessage({ id: 'expressions.yes' }).toUpperCase(), value: 'Sim' },
                  { label: formatMessage({ id: 'expressions.no' }).toUpperCase(), value: 'Não' },
                ]}
                style={{ minWidth: '200px' }}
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
          description={formatMessage({ id: TITLE_ID })}
          type={REPORT_TYPE_ID}
          parameters={getFilters()}
          loading={loading}
          disabled={
            loading ||
            Object.values(imperativeFiltersValues).includes(undefined) ||
            Object.values(imperativeFiltersValues).includes([])
          }
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
