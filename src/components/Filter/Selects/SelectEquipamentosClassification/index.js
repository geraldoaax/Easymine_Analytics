import { ConsoleSqlOutlined } from '@ant-design/icons'
import { SelectGenerics } from '../SelectGeneric'

const defaultProps = {
  // propertyLabel: 'Classificacao',
  // propertyId: 'EquipamentoClassificacaoID',
  placeholder: 'equipment.input.equipmentsClassification',
  minWidth: 300,
}



export const SelectEquipamentosClassification  = props => {
  return <SelectGenerics {...{ ...defaultProps, ...props }} />
}
