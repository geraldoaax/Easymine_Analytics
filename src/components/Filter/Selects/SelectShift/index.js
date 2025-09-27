import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'Turno',
  // propertyId: 'TurnoID',
  placeholder: 'shift.select.placeholder',
  minWidth: 200,
}

export const SelectShift = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
