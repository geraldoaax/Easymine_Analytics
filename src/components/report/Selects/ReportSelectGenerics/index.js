import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'general.option.description',
  allowSelectAll: true,
}

export const ReportSelectGenerics = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
