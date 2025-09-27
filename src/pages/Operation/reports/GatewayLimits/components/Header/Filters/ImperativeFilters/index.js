import React, { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { Row, Col, Button, Space } from 'antd'
import { ReportContext } from '../../../../Context/ReportContext'
import { Collapsable } from '@/components/Collapsable'
import { ResetButton } from '@/components/ResetButton'
import styles from './index.less'
import { getTodayFinalDate, getTodayInitialDate } from '@/utils/Dates'
import { useMultState } from '@/Hooks/useMultState'
import { CheckOutlined, DeleteOutlined } from '@ant-design/icons'

import {
  ImperativeFilterItem as FormItem,
  ImperativeFilterForm as Form,
} from '@/components/ImperativeFilterForm'
import { Toolbar } from './Components/Toolbar'
import { Selectors } from './Components/Selectors'
import { ActionButtons } from './Components/ActionButtons'
import { SearchButton } from '@/components/SearchButton'
import SelectShift from '@/components/Users/SelectShift'
import moment from 'moment'
import { AutoSearchButton } from '@/components/AutoSearchButton'
import { DatePicker } from '@/components/DatePicker/DatePicker'

const shiftManager = ({ value, HoraInicio, HoraFim, appcontext }) => {
  const { imperativeFilterOptions } = appcontext

  const diff = moment(HoraFim, 'HH:mm:ss').diff(
    moment(HoraInicio, 'HH:mm:ss'),
    'hours'
  )

  const incDay = diff < 0

  const turn = imperativeFilterOptions.find(({ name }) => name === 'turn')
  const date = imperativeFilterOptions.find(({ name }) => name === 'date')
  const dateStart = imperativeFilterOptions.find(
    ({ name }) => name === 'dateStart'
  )
  const dateEnd = imperativeFilterOptions.find(({ name }) => name === 'dateEnd')

  turn.onChange(value)

  const dateValue = moment(date.value)
    .utc(false)
    .format('YYYY-MM-DD')
  const dateStartValue = moment(
    dateValue + ' ' + HoraInicio,
    'YYYY-MM-DD HH:mm:ss'
  ).utc(true)

  const dateEndValue = moment(dateValue + ' ' + HoraFim, 'YYYY-MM-DD HH:mm:ss')
    .add(incDay ? 1 : 0, 'd')
    .utc(true)

  dateStart.onChange(dateStartValue.format('YYYY-MM-DD HH:mm:ss'))
  dateEnd.onChange(dateEndValue.format('YYYY-MM-DD HH:mm:ss'))
}

const dateManager = ({ value, appcontext }) => {
  const { imperativeFilterOptions } = appcontext

  const turn = imperativeFilterOptions.find(({ name }) => name === 'turn')
  const date = imperativeFilterOptions.find(({ name }) => name === 'date')

  turn.onChange(null)
  date.onChange(value)
}

export const ImperativeFilters = () => {
  const appcontext = useContext(ReportContext)
  const {
    ResetImperativeFilters,
    Search,
    loading,
    imperativeFilterOptions,
  } = appcontext

  return (
    // <Collapsable titleId={'collapse.imperative.filters'} open>
    <Col className={styles.Container}>
      <Row gutter={20}>
        <Toolbar>
          <ResetButton onClick={ResetImperativeFilters} disabled={loading} />
          <AutoSearchButton onTimeout={Search} loading={loading} />
        </Toolbar>
        <Selectors>
          <Form context={appcontext}>
            <FormItem name="date" useCustomOnChange>
              <DatePicker
                onChange={value => {
                  dateManager({ value, appcontext })
                }}
                showTime
              />
            </FormItem>
            <FormItem name="turn" useCustomOnChange>
              <SelectShift
                onChange={(value, { HoraFim, HoraInicio }) => {
                  shiftManager({ value, HoraFim, HoraInicio, appcontext })
                }}
              />
            </FormItem>
          </Form>
        </Selectors>
      </Row>
      <ActionButtons>
        <SearchButton
          loading={loading}
          disabled={loading}
          onClick={() => {
            Search()
            console.log('search')
          }}
        />
      </ActionButtons>
      {/* </Collapsable> */}
    </Col>
  )
}
