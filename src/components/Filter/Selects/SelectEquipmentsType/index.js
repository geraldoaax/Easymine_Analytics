import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'EquipamentoTipo',
  // propertyId: 'EquipamentoTipoID',
  placeholder: 'equipmentType.select.placeholder',
}

export const SelectEquipmentsType = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
