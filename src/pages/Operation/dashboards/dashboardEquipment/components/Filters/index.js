import { memo, useContext } from 'react'
import { Form, notification } from 'antd'
import { formatMessage } from 'umi'

import AntDatePickerForm from '@/components/Dashboard/FormInputs/AntDatePickerForm'
import AntSelectForm from '@/components/Dashboard/FormInputs/AntSelectForm'
import AntSubmitButton from '@/components/Dashboard/FormInputs/AntSubmitButton'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { getTodayInitialDate, getTodayWithTimeOffset } from '@/utils/Dates'

import { EquipmentContext } from '../../contexts/EquipmentContext'

import styles from './index.less'

function Filters() {
  const appContext = useContext(EquipmentContext)
  const { validateFields, setFieldsValue, resetFields } = appContext.filtersForm

  const DateFormat = getDefaultDateTimeFormat()
  const initialFilterValues = {
    shiftID: -1,
    dateStart: getTodayInitialDate(),
    dateEnd: getTodayWithTimeOffset(),
  }

  const openNotificationWithIcon = (type, returnMessage, returnDescription) => {
    notification[type]({
      message: returnMessage,
      description: returnDescription,
    })
  }

  async function clearFields() {
    await setFieldsValue(initialFilterValues)
  }

  async function filterClear() {
    await resetFields()
    await appContext.resetData()
    await clearFields()
  }

  async function onSubmit() {
    await validateFields()
      .then(values => {
        if (!appContext.loading) {
          appContext.Search({
            dateStart: values['dateStart'],
            dateEnd: values['dateEnd'],
            shiftID: values['shiftID'],
          })
        }
      })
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
        initialValues={initialFilterValues}
        form={appContext.filtersForm}
        name="Filter"
        wrapperCol={{ xl: 32 }}
        className={styles.formContent}
        onFinish={onSubmit}
      >
        <AntDatePickerForm
          format={DateFormat}
          name={'dateStart'}
          labelId={'dashboard.filter.startDate'}
          placeholderId={'dashboard.filter.startDateHour.placeholder'}
          required
          showTime
          showNow
        />
        <AntDatePickerForm
          format={DateFormat}
          name={'dateEnd'}
          labelId={'dashboard.filter.endDate'}
          placeholderId={'dashboard.filter.endDateHour.placeholder'}
          required
          showTime
          showNow
          disabledDate={current => {
            return current.valueOf() > Date.now()
          }}
        />
        {appContext.shiftFilterData.length ? (
          <AntSelectForm
            name={'shiftID'}
            labelId={'dashboard.filter.turn.placeholder'}
            placeholderId={'dashboard.filter.turn.placeholder'}
            allowClear={false}
            options={[
              {
                id: -1,
                desc: String(
                  formatMessage({ id: 'expressions.all' })
                ).toUpperCase(),
              },
              ...appContext.shiftFilterData,
            ]}
          />
        ) : (
          <></>
        )}

        <AntSubmitButton
          loading={appContext.loading}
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
