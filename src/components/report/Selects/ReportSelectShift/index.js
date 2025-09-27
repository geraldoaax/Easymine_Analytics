import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'shift.placeholder',
  allowSelectAll: true,
}

export const ReportSelectShift = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
