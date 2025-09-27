import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Button, DatePicker, Space } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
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

import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'
import { ReportSelectSector } from '@/components/report/Selects/ReportSelectSector'
import SelectUserSectors from '@/components/Users/SelectUserSectors'

import SelectUser from '@/components/Users/SelectUser'
import SelectEquipamentTag from '@/components/Equipments/SelectEquipamentTag'
import { ReportSelectGenericsNumber } from '@/components/report/Selects/ReportSelectGenericsNumber'

export const ImperativeFilters = () => {
  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    imperativeFiltersValues,
    Search,
    loading,
  } = appcontext

  return (
    <Col className={styles.Container}>
      <Row gutter={20}>
        <Toolbar>
          <ResetButton onClick={ResetImperativeFilters} disabled={loading} />
        </Toolbar>
        <Selectors>
          <Form context={appcontext}>
            <FormItem name="dateStart">
              <DatePicker
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.start.placeholder' })}
                showTime
              />
            </FormItem>
            <FormItem name="dateEnd">
              <DatePicker
                className={styles.DatePicker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
                showTime
              />
            </FormItem>
            <FormItem name="setorId">
              <SelectUserSectors />
            </FormItem>

            <FormItem name="equipamentoId">
              <SelectEquipamentTag allowSelectAll />
            </FormItem>
            <FormItem name="operadorId">
              <SelectUser allowSelectAll />
            </FormItem>
            <FormItem name="tempoMaiorQue">
              <ReportSelectGenericsNumber />
            </FormItem>
            <FormItem name="velocidadeMaiorQue">
              <ReportSelectGenericsNumber />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      <ActionButtons>
        <SearchButton loading={loading} disabled={loading} onClick={Search} />
        <ExportButton
          description={formatMessage({
            id: 'report.title.export.infraction.over.speed',
          })}
          type={'InfractionOverSpeed'}
          parameters={imperativeFiltersValues}
          loading={loading}
          disabled={loading}
        />
      </ActionButtons>
    </Col>
  )
}
