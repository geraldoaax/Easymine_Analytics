import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'flow.placeholder.destiny',
  allowSelectAll: true,
}

export const ReportSelectDestiny = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
