import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'EquipamentoTipo',
  // propertyId: 'EquipamentoTipoID',
  placeholder: 'user.placeholder.operator'
}

export const SelectEquipmentsType = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
