import { ResetButton } from '@/components/ResetButton'
import { Col, DatePicker, notification, Row } from 'antd'
import { useSelector } from 'dva'
import moment from 'moment'
import { useContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import { ReportContext } from '../../../Context/ReportContext'
import styles from './ImperativeFilters.less'

import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'
import {
  ImperativeFilterForm as Form,
  ImperativeFilterItem as FormItem,
} from '@/components/ImperativeFilterForm'
import { SearchButton } from '@/components/SearchButton'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { ActionButtons } from './Components/ActionButtons'
import { Selectors } from './Components/Selectors'
import { Toolbar } from './Components/Toolbar'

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
                className={styles.Picker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.start.placeholder' })}
              />
            </FormItem>

            <FormItem name="dateEnd">
              <DatePicker
                showTime={true}
                className={styles.Picker}
                format={getDefaultDateTimeFormat()}
                placeholder={formatMessage({ id: 'date.end.placeholder' })}
                status={error ? 'error' : ''}
              />
            </FormItem>
          </Form>
        </Selectors>
        <ActionButtons>
          <SearchButton
            loading={loading}
            disabled={loading}
            onClick={handleSearch}
          />
          <ExportButton
            description={formatMessage({
              id: 'report.title.export.horimeterActivity',
            })}
            type={'HorimeterActivity'}
            parameters={{
              ...imperativeFiltersValues,
              userid,
            }}
            loading={loading}
            disabled={loading}
          />
        </ActionButtons>
      </Row>
    </Col>
  )
}
