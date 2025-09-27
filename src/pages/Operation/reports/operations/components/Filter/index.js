/* eslint-disable react/react-in-jsx-scope */
// #region import do react, antd, dva e umi
import {
  Button,
  Collapse,
  DatePicker,
  Form,
  notification,
  Row,
  Space,
  Typography,
  Checkbox,
} from 'antd'
import { memo, useContext, useEffect } from 'react'
import { formatMessage } from 'umi'

// #endregion
import moment from 'moment'
import { getTodayFinalDate, getTodayInitialDate } from '@/utils/Dates'
import { CheckOutlined, DeleteOutlined } from '@ant-design/icons'
import styles from './index.less'
// #region import do ContextApi

import { ReportContext } from '@/pages/Operation/reports/operations/components/contexts/ReportContext'
import { ExportButton } from '@/components/GlobalHeader/ReportExportAlert/components/ExportButton'
// #endregion
// #endregion
// #endregion

// #region  component
const { Panel } = Collapse

function Filter() {
  // #region  Form
  const [form] = Form.useForm()
  const { validateFields, setFieldsValue } = form
  // #endregion

  // #region  ContextApi
  const appcontext = useContext(ReportContext)
  // #endregion

  // #region functions
  const onReset = () => {
    const intialDate = getTodayInitialDate()
    const finalDate = getTodayFinalDate()
    setFieldsValue({
      startDate: intialDate,
      endDate: finalDate,
    })
    appcontext.setDataProcess(0)
    appcontext.setProgressPercent(0)
    appcontext.resetConst()
    appcontext.setDateStart(intialDate)
    appcontext.setDateEnd(finalDate)
    appcontext.setExecuteGet(false)
    appcontext.setClearFilter(true)
  }

  async function onClose() {
    appcontext.SetVisibleFilters(false)
  }

  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  async function onSubmit() {
    await validateFields()
      .then(values => {
        if (values.startDate && values.endDate) {
          appcontext.setDateStart(values.startDate)
          appcontext.setDateEnd(values.endDate)

          const date1 = new Date(values.startDate)
          const date2 = new Date(values.endDate)
          if (
            date1.getTime() > date2.getTime() &&
            appcontext.currentOperation === 0
          ) {
            throw new Error()
          } else {
            appcontext.UpdateExecuteGet(true)
            onClose()
          }
          appcontext.resetConst()
          appcontext.UpdateExecuteGet(false)
        }
      })
      .catch(errorInfo => {
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'report.message.validation.Data', errorInfo })
        )
      })
  }

  async function onChangeCheckBox(checkedCurrentOperation) {
    if (checkedCurrentOperation === true) {
      checkedCurrentOperation = 1
    } else {
      checkedCurrentOperation = 0
    }
    appcontext.setCurrentOperation(() => {
      return checkedCurrentOperation
    })
  }
  // #endregion

  // #region effects
  useEffect(() => {
    if (appcontext.visibleFilters === true) {
      setFieldsValue({
        startDate: getTodayInitialDate(),
        endDate: getTodayFinalDate(),
      })
    }
  }, [appcontext.visibleFilters === true])
  // #endregion

  return (
    <Collapse ghost={['true']} defaultActiveKey={['Filters']}>
      <Panel
        header={
          <Typography style={{ fontSize: 14, color: '#909090' }}>
            {formatMessage({ id: 'collapse.filter' })}
          </Typography>
        }
        key="Filters"
      >
        <Row gutter={20} style={{ marginBottom: '5px' }}>
          <Form
            layout="inline"
            form={form}
            name="Filter"
            wrapperCol={{ xl: 32 }}
            style={{ width: '100%', gap: '10px' }}
          >
            <Form.Item
              className={styles.Margin}
              name="startDate"
              label={formatMessage({ id: 'date.start' })}
              rules={[
                {
                  required: true,
                  message: formatMessage({ id: 'date.start.placeholder' }),
                },
              ]}
            >
              <DatePicker
                className={styles.Picker}
                format="DD/MM/YYYY HH:mm:ss"
                showNow={false}
                showTime
                onOk={date => appcontext.setDateStart(date)}
                onClick={date => appcontext.setDateStart(date)}
                placeholder={formatMessage({ id: 'date.title' })}
              />
            </Form.Item>
            <Form.Item
              className={styles.Margin}
              name="endDate"
              label={formatMessage({ id: 'date.end' })}
              rules={[
                {
                  required: true,
                  message: formatMessage({ id: 'date.end.placeholder' }),
                },
              ]}
            >
              <DatePicker
                className={styles.Picker}
                format="DD/MM/YYYY HH:mm:ss"
                showNow={false}
                showTime
                onOk={date => appcontext.setDateEnd(date)}
                onClick={date => appcontext.setDateEnd(date)}
                placeholder={formatMessage({ id: 'date.title' })}
              />
            </Form.Item>
            <Form.Item
              className={styles.Margin}
              name="currentAllocation"
              label={formatMessage({ id: 'current.Allocation' })}
              rules={[
                {
                  message: formatMessage({
                    id: 'current.Allocation.placeholder',
                  }),
                },
              ]}
            >
              <Checkbox
                name="currentAllocation"
                value
                defaultChecked={appcontext.currentOperation}
                onChange={e => onChangeCheckBox(e.target.checked)}
              ></Checkbox>
            </Form.Item>
            <Form.Item className={styles.Margin}>
              <Space className={styles.Space}>
                <Button
                  className={styles.Button}
                  onClick={onSubmit}
                  icon={<CheckOutlined />}
                  loading={appcontext.loading}
                  disabled={appcontext.loading}
                >
                  {formatMessage({ id: 'button.Search' })}
                </Button>
                <ExportButton
                  description={formatMessage({
                    id: 'reportOperations.export.title',
                  })}
                  type={'Operations'}
                  parameters={{
                    dateStart: appcontext.startDate,
                    dateEnd: appcontext.endDate,
                    currentoperation: appcontext.currentOperation,
                  }}
                  loading={appcontext.loading}
                  disabled={appcontext.loading}
                />
                <Button
                  className={styles.Button}
                  onClick={onReset}
                  icon={<DeleteOutlined />}
                  disabled={appcontext.loading}
                >
                  {formatMessage({ id: 'button.Reset' })}
                </Button>
              </Space>
            </Form.Item>
          </Form>
        </Row>
      </Panel>
    </Collapse>
  )
}
// #endregion

// #region export component
export default memo(Filter)
// #endregion
