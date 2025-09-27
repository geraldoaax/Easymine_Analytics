import { list } from './services/api'
import { DestinyType } from './services/types'
import { SelectBase } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '@/components/Selects/SelectBase/types'
import { } from './services/api'
import { formatMessage } from '@/utils/locale'

/**
 * 
 * @param {SelectBaseProps<number, DestinyType>} props 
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
 * @returns 
 */
export const SelectDestinyForActivity = ({
  centerCostClassificationId,
  typeMaterialID,
  ...rest
}) => {

  const handleList = async () => {
    try {
      // esse endpoint está enviando no formato diferente, essa função faz o ajuste
      const result = await list({ CentroCustoClassificacaoID: centerCostClassificationId, MaterialID: typeMaterialID })
      return result?.data ?? []
    }
    catch (error) {
      console.error(error)
    }
    return []
  }

  return (
    <Select
      {...rest}
      list={handleList}
      extractKey={(item) => item.FrenteLocalID.toString()}
      extractLabel={(item) => item.Descricao}
      extractValue={(item) => item.FrenteLocalID}
      defaultAllValue={-1}
      placeholder={formatMessage({ id: 'flow.placeholder.destiny' })}
    />
  )
}
