import { memo, useContext, useMemo, useEffect } from 'react'
import { Button, DatePicker, Form, Row, Select, Typography } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { formatMessage } from 'umi'
import styles from './index.less'

import { OperationalIndexContext } from '../../contexts/OperationalIndexContext'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'

import {
  ImperativeFilterItem as ImperativeFormItem,
  ImperativeFilterForm as ImperativeForm,
} from '@/components/ImperativeFilterForm'

const generalIndicators = [
  {
    value: 'DF',
    label: formatMessage({
      id: 'dashboard.operationalIndex.physical.availability',
    }),
  },
  {
    value: 'UF',
    label: formatMessage({ id: 'dashboard.operationalIndex.physical.use' }),
  },
  {
    value: 'RO',
    label: formatMessage({
      id: 'dashboard.operationalIndex.operating.income',
    }),
  },
]

const productivityIndicators = [
  {
    value: 'PH',
    label: formatMessage({
      id: 'dashboard.operationalIndex.hourly.production',
    }),
  },
  {
    value: 'PHEF',
    label: formatMessage({
      id: 'dashboard.operationalIndex.effective.productivity',
    }),
  },
]

function Filters() {
  const [form] = Form.useForm()
  const appContext = useContext(OperationalIndexContext)
  const DateFormat = getDefaultDateTimeFormat()
  const {
    resetData,
    loading,
    Search,
    data,
    equipmentTypeId,
    setEquipmentTypeId,
    indicator,
    setIndicator,
  } = appContext

  async function filterClear() {
    form.resetFields()
    await resetData()
  }

  const indicators = useMemo(() => {
    const productivityTypes = [1, 7, 9, 25]
    if (productivityTypes.includes(equipmentTypeId)) {
      return [...generalIndicators, ...productivityIndicators]
    }
    return generalIndicators
  }, [equipmentTypeId])

  useEffect(() => {
    if (!['PH', 'PHEF'].includes(indicator?.value)) return

    const productivityTypes = [1, 7, 9, 25]
    if (!productivityTypes.includes(equipmentTypeId)) {
      setIndicator(generalIndicators[0])
      form.setFieldValue('indicator', generalIndicators[0].value)
    }
  }, [equipmentTypeId, indicator?.value, form])

  const equipmentsTypeFilter = useMemo(() => {
    if (!data) return []
    const filterData = data.reduce((acc, item) => {
      if (!acc[item.EquipamentoTipoID]) {
        acc[item.EquipamentoTipoID] = {
          value: item.EquipamentoTipoID,
          label: item.Tipo,
        }
      }
      return acc
    }, {})
    return Object.values(filterData)
  }, [data])

  useEffect(() => {
    if (!data || !data.length) {
      form.resetFields(['equipmentType', 'indicator'])
      setEquipmentTypeId(null)
      setIndicator(null)
    }
  }, [data])

  return (
    <div className={styles.filtersContainer}>
      <Row>
        <ImperativeForm context={appContext}>
          <ImperativeFormItem name="dateStart" vertical={false}>
            <DatePicker
              className={styles.datePicker}
              showNow={false}
              format={DateFormat}
              showTime={true}
              disabled={loading}
            />
          </ImperativeFormItem>

          <ImperativeFormItem name="dateEnd">
            <DatePicker
              className={styles.datePicker}
              showNow={false}
              format={DateFormat}
              showTime={true}
              disabled={loading}
            />
          </ImperativeFormItem>
        </ImperativeForm>

        <Button
          className={styles.searchButton}
          onClick={Search}
          loading={loading}
          htmlType="submit"
          icon={<SearchOutlined />}
        >
          {loading
            ? formatMessage({ id: 'buttom.SearchLoading' })
            : formatMessage({ id: 'buttom.Search' })}
        </Button>
      </Row>

      <Row className={styles.optionalFiltersRow}>
        <Form layout="vertical" form={form}>
          <Typography.Text className={styles.formRowLabel}>
            {formatMessage({ id: 'component.label.view.filters' })}
          </Typography.Text>
          <Row className={styles.formRow}>
            <Form.Item
              name={'equipmentType'}
              className={styles.formItem}
              label={formatMessage({
                id: 'dashboard.filter.equipmentType',
              })}
            >
              <Select
                className={styles.select}
                disabled={loading || !data?.length}
                loading={loading}
                onChange={value => setEquipmentTypeId(value)}
                options={equipmentsTypeFilter}
              />
            </Form.Item>

            <Form.Item
              name={'indicator'}
              className={styles.formItem}
              label={formatMessage({ id: 'dashboard.filter.index' })}
            >
              <Select
                className={styles.select}
                disabled={loading || !equipmentTypeId}
                loading={loading}
                onChange={(_, selected) => setIndicator(selected)}
                options={indicators}
              />
            </Form.Item>
          </Row>
        </Form>

        <a className={styles.resetButton} onClick={filterClear}>
          {formatMessage({ id: 'dashboard.filter.clear' })}
        </a>
      </Row>
    </div>
  )
}

export default memo(Filters)
