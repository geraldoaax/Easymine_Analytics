import { list } from './services/api'
import { SelectBase } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '../SelectBase/types'
import { formatMessage } from 'umi'
import { SelectStackBreakStatusType } from './services/types'


/**
 * 
 * @param {SelectBaseProps<number,SelectStackBreakStatusType>} props
 * @returns {JSX.Element}
 */
export const SelectStackBreakStatus = ({
  ...rest
}) => {

  /**
   * 
   * @param {SelectStackBreakStatusType} item 
   * @returns {string}
   */
  const handleExtractKey = (item) => String(item.PilhaQuebraStatusID)

  /**
   * 
   * @param {SelectStackBreakStatusType} item
   * @returns {string}
   */
  const handleExtractLabel = (item) => item.Descricao

  /**
   * @param {SelectStackBreakStatusType} item
   * @returns {number}
   */
  const handleExtractValue = (item) => item.PilhaQuebraStatusID

  return (
    <SelectBase
      {...rest}
      list={list}
      extractKey={handleExtractKey}
      extractValue={handleExtractValue}
      extractLabel={handleExtractLabel}
      defaultAllValue={-1}
      placeholder={formatMessage({ id: 'stack.label.break.status' })}
    />
  )
}
