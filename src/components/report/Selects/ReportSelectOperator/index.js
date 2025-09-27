import { formatMessage } from 'umi'
import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'user.placeholder.operator',
  allowSelectAll: true,
}

export const ReportSelectOperator = props => {
  const _options = _.get(props, 'options', [])

  const options = _options.map(({ value, label }) => ({
    value,
    label: label ?? formatMessage({ id: 'expressions.no.operator' }),
  }))

  return <SelectGenerics {...{ ...defaultProps, ...props, options }} />
}
