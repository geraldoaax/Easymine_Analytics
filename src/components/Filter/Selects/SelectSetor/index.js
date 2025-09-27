import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  propertyLabel: 'Setor',
  propertyId: 'SetorID',
  placeholder: 'setor.select.placeholder',
}

export const SelectSetor = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
