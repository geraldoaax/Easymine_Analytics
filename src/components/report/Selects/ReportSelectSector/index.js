import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'setor.select.placeholder',
  allowSelectAll: false,
  customSort: ({ label: labelA }, { label: labelB }) => {
    return labelA.localeCompare(labelB)
  },
}

export const ReportSelectSector = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
