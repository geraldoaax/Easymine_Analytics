import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'Turno',
  // propertyId: 'TurnoID',
  placeholder: 'trackingType.select.placeholder',
  minWidth: 200,
}

export const SelectTrackingType = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
