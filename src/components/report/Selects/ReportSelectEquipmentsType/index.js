import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'equipmentType.select.placeholder',
  allowSelectAll: true,
  customSort: ({ label: labelA }, { label: labelB }) => {
    return (labelA).localeCompare(labelB)
  },
}

export const ReportSelectEquipmentsType = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
