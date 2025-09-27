import { memo, useContext } from 'react'
import { Form, notification } from 'antd'
import { formatMessage } from 'umi'

import AntDatePickerForm from '@/components/Dashboard/FormInputs/AntDatePickerForm'
import AntSelectForm from '@/components/Dashboard/FormInputs/AntSelectForm'
import AntSubmitButton from '@/components/Dashboard/FormInputs/AntSubmitButton'

import { MaintenanceContext } from '../../contexts/MaintenanceContext'
import { getTodayFinalDate, getTodayInitialDate } from '@/utils/Dates'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import styles from './index.less'

function Filters() {
  const appContext = useContext(MaintenanceContext)
  const {
    data,
    equipmentsTypes,
    formRef,
    loading,
    Search,
    resetData,
  } = appContext
  const { validateFields } = formRef

  const DATE_FORMAT = getDefaultDateTimeFormat()

  const openNotificationWithIcon = (type, message, description) => {
    notification[type]({
      message,
      description,
    })
  }

  async function filterClear() {
    await formRef.resetFields()
    await resetData()
  }

  async function onSubmit() {
    await validateFields()
      .then(() => Search())
      .catch(errorInfo => {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'dashboard.filter.submit.error', errorInfo })
        )
      })
  }

  return (
    <div>
      <Form
        layout="vertical"
        form={formRef}
        name="Filter"
        wrapperCol={{ xl: 32 }}
        className={styles.formContent}
        initialValues={{
          equipmentTypeId: -1,
          dateStart: getTodayInitialDate(),
          dateEnd: getTodayFinalDate(),
        }}
      >
        <AntDatePickerForm
          format={DATE_FORMAT}
          name={'dateStart'}
          labelId={'dashboard.filter.startDate'}
          placeholderId={'dashboard.filter.startDateHour.placeholder'}
          required
          showTime
        />
        <AntDatePickerForm
          format={DATE_FORMAT}
          name={'dateEnd'}
          labelId={'dashboard.filter.endDate'}
          placeholderId={'dashboard.filter.endDateHour.placeholder'}
          required
          showTime
        />
        {data && (
          <>
            <AntSelectForm
              name={'equipmentTypeId'}
              labelId={'dashboard.filter.equipmentType'}
              placeholderId={'dashboard.filter.equipmentType.placeholder'}
              options={[
                {
                  id: -1,
                  desc: formatMessage({ id: 'expressions.all' }).toUpperCase(),
                },
                ...equipmentsTypes,
              ]}
              required
            />
          </>
        )}

        <AntSubmitButton
          loading={loading}
          onClick={onSubmit}
          text={'buttom.Search'}
          textLoading={'buttom.SearchLoading'}
        />
      </Form>
      <div className={styles.resetButton}>
        <a onClick={filterClear}>
          {formatMessage({ id: 'dashboard.filter.clear' })}
        </a>
      </div>
    </div>
  )
}

export default memo(Filters)
