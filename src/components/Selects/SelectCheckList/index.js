import { list } from './services/api'
import { SelectBase } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '../SelectBase/types'
import { formatMessage } from 'umi'
import { ClientType } from './services/types'


/**
 * 
 * @param {SelectBaseProps<number,ClientType>} props
 * @returns {JSX.Element}
 */
export const SelectCheckList = ({
  equipmentTypeValue,
  ...rest
}) => {

  const handleList = async () => {
    return list({ equipmentTypeValue }) // Busca filtrada pela API
  }

  /**
   * 
   * @param {ClientType} item 
   * @returns {string}
   */
  const handleExtractKey = (item) => item.CheckListID.toString()

  /**
   * 
   * @param {ClientType} item
   * @returns {string}
   */
  const handleExtractLabel = (item) => item.Descricao

  /**
   * @param {ClientType} item
   * @returns {number}
   */
  const handleExtractValue = (item) => item.CheckListID

  return (
    <SelectBase
      {...rest}
      list={handleList}
      extractKey={handleExtractKey}
      extractValue={handleExtractValue}
      extractLabel={handleExtractLabel}
      defaultAllValue={-1}
      placeholder={formatMessage({ id: 'field.placeholder.SelectChecklists' })}
    />
  )
}
