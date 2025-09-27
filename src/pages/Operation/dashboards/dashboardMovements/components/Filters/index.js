import { memo, useContext, useState } from 'react'
import { Form, notification } from 'antd'

import { formatMessage } from 'umi'

import AntDatePickerForm from '@/components/Dashboard/FormInputs/AntDatePickerForm'
import AntSelectForm from '@/components/Dashboard/FormInputs/AntSelectForm'
import AntSubmitButton from '@/components/Dashboard/FormInputs/AntSubmitButton'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { getTodayInitialDate, getTodayWithTimeOffset } from '@/utils/Dates'

import { MovementsContext } from '../../contexts/MovementsContext'

import styles from './index.less'
import SelectMultipleUserSectors from '@/components/Users/SelectMultipleUserSectors'

function Filters({ type }) {
  const [searchDisabled, setSearchDisabled] = useState(false)
  const appContext = useContext(MovementsContext)
  const { validateFields, setFieldsValue, resetFields } = appContext.filtersForm

  const DateFormat = getDefaultDateTimeFormat()
  const initialFilterValues = {
    materialID: -1,
    setorID: -1,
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
            materialID: values['materialID'],
            setorID: values['setorID'],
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
          disabled={searchDisabled}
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
          disabled={searchDisabled}
        />

        <Form.Item
          name="setorID"
          label={formatMessage({ id: 'field.Sector' })}
          required
          rules={[
            {
              required: true,
              message: formatMessage({
                id: 'dashboard.filter.requiredMessage',
              }),
            },
          ]}
        >
          <SelectMultipleUserSectors
            showUserPermissionAlert
            actionUserWithoutPermission={() => setSearchDisabled(true)}
            className={styles.selectSector}
          />
        </Form.Item>

        {appContext.materialFilterData.length ? (
          <AntSelectForm
            name={'materialID'}
            labelId={'dashboard.filter.materialType.placeholder'}
            placeholderId={'dashboard.filter.materialType.placeholder'}
            options={[
              {
                id: -1,
                desc: String(
                  formatMessage({ id: 'expressions.all' })
                ).toUpperCase(),
              },
              ...appContext.materialFilterData,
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
          disabled={searchDisabled}
        />
      </Form>
      <div className={styles.resetButton}>
        <a
          onClick={() => {
            if (!searchDisabled) filterClear()
          }}
        >
          {formatMessage({ id: 'dashboard.filter.clear' })}
        </a>
      </div>
    </div>
  )
}

export default memo(Filters)
