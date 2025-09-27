import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  allowSelectAll: true,
  customSort: ({ label: labelA }, { label: labelB }) => {
    return (labelA).localeCompare(labelB)
  },
}

export const ReportSelect = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }}  placeholder={props.placeholder} />
}
