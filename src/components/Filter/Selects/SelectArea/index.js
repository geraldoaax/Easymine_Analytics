import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'Turno',
  // propertyId: 'TurnoID',
  placeholder: 'area.select.placeholder',
  minWidth: 200,
}

export const SelectArea = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
