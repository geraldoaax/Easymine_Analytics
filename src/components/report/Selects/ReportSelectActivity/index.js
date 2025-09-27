import { formatMessage } from 'umi'
import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'
import { Select, Typography } from 'antd'
import styles from './index.less'

const { Option } = Select
const { Text } = Typography

const defaultProps = {
  placeholder: 'activity.placeholder.title',
  allowSelectAll: true,
}

export const ReportSelectActivity = props => {
  const _options = _.get(props, 'options', [])

  const options = _options.map(({ value, label }) => ({
    value,
    label: label ?? formatMessage({ id: 'expressions.no.activity' }),
  }))

  const customRender = ({ label, value }) => {
    const splitted = label.split('=>').map(item => item.trim())
    const origem = _.get(splitted, '[0]')
    const machine = _.get(splitted, '[1]')
    const destino = _.get(splitted, '[2]')

    return (
      <Option key={value} value={value}>
        {splitted.length > 1 ? (
          <div>
            <Text className={styles.textOrigem}>{origem}</Text>
            <Text className={styles.textSeparator}>{'=>'}</Text>
            <Text className={styles.textMachine}>{machine}</Text>
            <Text className={styles.textSeparator}>{'=>'}</Text>
            <Text className={styles.textDestino}>{destino}</Text>
          </div>
        ) : (
          <div>
            <Text className={styles.textLabel}>{label}</Text>
          </div>
        )}
      </Option>
    )
  }

  return (
    <SelectGenerics
      {...{ ...defaultProps, ...props, options, minWidth: 400, customRender }}
    />
  )
}
