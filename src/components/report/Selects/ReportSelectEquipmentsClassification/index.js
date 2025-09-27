import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'equipmentClassification.select.placeholder',
  allowSelectAll: true,
  customSort: ({ label: labelA }, { label: labelB }) => {
    return (labelA).localeCompare(labelB)
  },
}

export const ReportSelectEquipmentsClassification = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
