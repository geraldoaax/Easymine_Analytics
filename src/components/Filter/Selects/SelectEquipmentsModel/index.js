import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'Turno',
  // propertyId: 'TurnoID',
  placeholder: 'equipmentModel.select.placeholder',
  minWidth: 200,
}

export const SelectEquipmentsModel = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
