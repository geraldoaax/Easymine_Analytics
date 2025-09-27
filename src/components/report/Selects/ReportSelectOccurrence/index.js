import { formatMessage } from 'umi'
import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'ocorrence.Descrition',
  allowSelectAll: true,
}

export const ReportSelectOccurrence = props => {
  const _options = _.get(props, 'options', [])

  const options = _options.map(({ value, label }) => ({
    value,
    label: label ?? formatMessage({ id: 'expressions.no.occurrence' }),
  }))

  return <SelectGenerics {...{ ...defaultProps, ...props, options }} />
}
