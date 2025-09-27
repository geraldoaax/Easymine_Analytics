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
import SelectMultipleShift from '@/components/Users/SelectMultipleShift'
import SelectMultipleTeam from '@/components/Users/SelectMultipleTeam'
import SelectMultipleEquipmentsModel from '@/components/Equipments/SelectMultipleEquipmentsModel'
import { Input } from '@/components/Input'
import SelectUserSectors from '@/components/Users/SelectUserSectors'
import SelectEquipmentsClassification from '@/components/Equipments/SelectEquipmentsClassification'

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
  const { dataInicial, dataFinal } = imperativeFiltersValues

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
    if (moment(dataInicial).isAfter(moment(dataFinal))) {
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
            <FormItem name="DT1">
              <DatePicker
                showTime={true}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.start.placeholder' })}
                style={{ width: 200 }}
              />
            </FormItem>

            <FormItem name="DT2">
              <DatePicker
                showTime={true}
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
                status={error ? 'error' : ''}
                style={{ width: 200 }}
              />
            </FormItem>

            <FormItem name="SETORID">
              <SelectUserSectors
                allowSelectAll
              />
            </FormItem>

            <FormItem name="CLASSIFICACAO">
              <SelectEquipmentsClassification
                allowSelectAll
                style={{ minWidth: 200 }}
              />
            </FormItem>

            <FormItem name="equipamentoModeloID">
              <SelectMultipleEquipmentsModel
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                //EquipamentoClassificacaoID={24}
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem>

            {/* <FormItem name="proprietarioID">
              <SelectMultipleEquipmentsProprietary
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                EquipamentoClassificacaoID={
                  imperativeFiltersValues?.equipamentoClassificacaoID || -1
                }
                Ativo={true}
                style={{ minWidth: 200 }}
              />
            </FormItem> */}

            <FormItem name="equipamentoID">
              <SelectMultipleEquipmentTag
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                filterEquipmentClassificationID={
                  imperativeFiltersValues?.equipamentoClassificacaoID || -1
                }
                // filterEquipmentOwnerID={
                //   imperativeFiltersValues?.proprietarioID || -1
                // }
                filterEquipmentModelID={
                  imperativeFiltersValues?.equipamentoModeloID || -1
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
            id: 'report.title.lossProfile',
          })}
          type={'LossProfile'}
          parameters={{
            dataInicial,
            dataFinal,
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
