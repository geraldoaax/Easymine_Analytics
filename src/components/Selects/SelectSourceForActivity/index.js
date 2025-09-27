import { list } from './services/api'
import { SourceType } from './services/types'
import { SelectBase } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '@/components/Selects/SelectBase/types'
import { } from './services/api'
import { formatMessage } from '@/utils/locale'


/**
 * 
 * @param {SelectBaseProps<number, SourceType>} props 
 * @returns {JSX.Element}
 */
const Select = (props) => {
  return <SelectBase
    {...props}
  />
}


/**
 * 
 * @param {object} props
 * @param {number} props.centerCostClassificationId
 * @returns {JSX.Element}
 */
export const SelectSourceForActivity = ({
  centerCostClassificationId,
  typeMaterialID,
  ...rest
}) => {

  const handleList = async () => {
    return list({ CentroCustoClassificacaoID: centerCostClassificationId, MaterialID: typeMaterialID })
  }

  return (
    <Select
      {...rest}
      list={handleList}
      extractKey={(item) => item.FrenteLocalID.toString()}
      extractLabel={(item) => item.Descricao}
      extractValue={(item) => item.FrenteLocalID}
      defaultAllValue={-1}
      placeholder={formatMessage({
        id: 'activity.select.validationSource',
      })}
    />
  )
}
