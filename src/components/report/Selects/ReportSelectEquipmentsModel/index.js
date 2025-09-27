import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'equipmentModel.select.placeholder',
  allowSelectAll: true,
  customSort: ({ label: labelA }, { label: labelB }) => {
    return (labelA).localeCompare(labelB)
  },
}

export const ReportSelectEquipmentsModel = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
