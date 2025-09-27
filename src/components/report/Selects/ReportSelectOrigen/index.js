import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'flow.placeholder.origen',
  allowSelectAll: true,
}

export const ReportSelectOrigen = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
