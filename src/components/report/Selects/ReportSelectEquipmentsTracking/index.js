import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'equipment.select.tracking',
  allowSelectAll: true,
  customSort: ({ label: labelA }, { label: labelB }) => {
    return (labelA).localeCompare(labelB)
  },
}

export const ReportSelectEquipmentsTracking = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
