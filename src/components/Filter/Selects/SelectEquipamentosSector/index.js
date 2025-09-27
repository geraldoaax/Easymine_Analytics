import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'EquipamentoTipo',
  // propertyId: 'EquipamentoTipoID',
  placeholder: 'equipmentSector.select.placeholder',
}

export const SelectEquipamentosSector = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
