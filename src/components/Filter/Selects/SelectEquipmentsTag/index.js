import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'Tag',
  // propertyId: 'EquipamentoID',
  placeholder: 'equipment.tag.placeholder',
  minWidth: 200,
}

export const SelectEquipmentsTag = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
