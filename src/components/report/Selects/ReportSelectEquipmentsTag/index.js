import { SelectGenerics } from '@/components/Filter/Selects/SelectGeneric'

const defaultProps = {
  placeholder: 'equipment.tag.placeholder',
  allowSelectAll: true,
  customSort: ({ label: labelA }, { label: labelB }) => {
    const [prefixA, numberA] = labelA.split('-')
    const [prefixB, numberB] = labelB.split('-')

    const comparePre = (prefixA || '').localeCompare(prefixB || '')
    const compareNum = Number(numberA) - Number(numberB)
    return comparePre !== 0 ? comparePre : compareNum
  },
}

export const ReportSelectEquipmentsTag = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
