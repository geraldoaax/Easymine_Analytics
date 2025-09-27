import { ConsoleSqlOutlined } from '@ant-design/icons'
import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'Classificacao',
  // propertyId: 'EquipamentoClassificacaoID',
  placeholder: 'equipment.input.timeCategory',
  minWidth: 300,
}

export const SelectTimeCategory = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
