import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, DatePicker, notification, Typography } from 'antd'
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

import SelectShiftType from '@/components/SelectShiftType'
import SelectMultipleUserSectors from '@/components/Users/SelectMultipleUserSectors'
import SelectMultipleEquipmentClassification from '@/components/Equipments/SelectMultipleEquipmentClassification'
import SelectMultipleEquipmentTag from '@/components/Equipments/SelectMultipleEquipmentTag'
import SelectMultipleEquipmentType from '@/components/Equipments/SelectMultipleEquipmentType'
import SelectMultipleEquipmentsProprietary from '@/components/Equipments/SelectMultipleEquipmentsProprietary'
import SelectMultipleEquipmentsModel from '@/components/Equipments/SelectMultipleEquipmentsModel'
import SelectMultipleShift from '@/components/Users/SelectMultipleShift'
import SelectMultipleTeam from '@/components/Users/SelectMultipleTeam'

const { Text } = Typography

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

  function dateFormatTimeZone(date) {
    if (typeof date === 'string') return date
    return moment(date)
      .utc(false)
      .format('YYYY-MM-DD HH:mm:ss')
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
              <SelectShiftType />
            </FormItem>

            <FormItem name="equipamentoSetorID">
              <SelectMultipleUserSectors style={{ minWidth: 207 }} />
            </FormItem>

            <FormItem name="equipmentClassificationID">
              <SelectMultipleEquipmentClassification
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                style={{ minWidth: 207 }}
              />
            </FormItem>

            <FormItem name="equipamentoTipoID">
              <SelectMultipleEquipmentType
                style={{ minWidth: 207 }}
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                EquipamentoClassificacaoID={
                  imperativeFiltersValues?.equipmentClassificationID || -1
                }
              />
            </FormItem>

            <FormItem name="equipamentoModeloID">
              <SelectMultipleEquipmentsModel
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                EquipamentoClassificacaoID={
                  imperativeFiltersValues?.equipmentClassificationID || -1
                }
                EquipamentoTipoID={
                  imperativeFiltersValues?.equipamentoTipoID || -1
                }
                style={{ minWidth: 207 }}
              />
            </FormItem>

            <FormItem name="proprietarioID">
              <SelectMultipleEquipmentsProprietary
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                EquipamentoClassificacaoID={
                  imperativeFiltersValues?.equipmentClassificationID || -1
                }
                EquipamentoTipoID={
                  imperativeFiltersValues?.equipamentoTipoID || -1
                }
                EquipamentoModeloID={
                  imperativeFiltersValues?.equipamentoModeloID || -1
                }
                style={{ minWidth: 207 }}
              />
            </FormItem>

            <FormItem name="equipamentoID">
              <SelectMultipleEquipmentTag
                style={{ minWidth: 207 }}
                SetorID={imperativeFiltersValues?.equipamentoSetorID || -1}
                filterEquipmentModelID={
                  imperativeFiltersValues?.equipamentoModeloID || -1
                }
                filterEquipmentClassificationID={
                  imperativeFiltersValues?.equipmentClassificationID || -1
                }
                filterEquipmentTypeID={
                  imperativeFiltersValues?.equipamentoTipoID || -1
                }
                filterEquipmentOwnerID={
                  imperativeFiltersValues?.proprietarioID || -1
                }
              />
            </FormItem>

            <FormItem
              name="turnoID"
              hidden={['AG', 'AGG'].includes(imperativeFiltersValues.TypeID)}
            >
              <SelectMultipleShift style={{ minWidth: 207 }} />
            </FormItem>

            <FormItem
              name="turmaID"
              hidden={['AG', 'AGG'].includes(imperativeFiltersValues.TypeID)}
            >
              <SelectMultipleTeam style={{ minWidth: 207 }} />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      {imperativeFiltersValues.TypeID == 'AGC' && (
        <Row className={styles.text}>
          <Text type="warning">
            {formatMessage({
              id: 'report.message.operationalIndexes.search.date',
            })}
          </Text>
        </Row>
      )}
      <ActionButtons>
        <SearchButton
          loading={loading}
          disabled={loading}
          onClick={handleSearch}
        />
        <ExportButton
          description={formatMessage({
            id: 'report.title.export.operationalIndexes',
          })}
          type={'OperationalIndexes'}
          parameters={{
            dateStart: dateFormatTimeZone(dateStart),
            dateEnd: dateFormatTimeZone(dateEnd),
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
