import { ConsoleSqlOutlined } from '@ant-design/icons'
import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'Classificacao',
  // propertyId: 'EquipamentoClassificacaoID',
  placeholder: 'equipment.input.ocurrence',
  minWidth: 300,
}

export const SelectOccurrence = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
