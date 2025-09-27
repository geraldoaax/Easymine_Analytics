import { list } from './services/api'
import { SelectBase } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '../SelectBase/types'
import { formatMessage } from 'umi'
import { SelectStackStatusType } from './services/types'


/**
 * 
 * @param {SelectBaseProps<number,SelectStackStatusType>} props
 * @returns {JSX.Element}
 */
export const SelectStackStatus = ({
  ...rest
}) => {

  /**
   * 
   * @param {SelectStackStatusType} item 
   * @returns {string}
   */
  const handleExtractKey = (item) => String(item.PilhaStatusID)

  /**
   * 
   * @param {SelectStackStatusType} item
   * @returns {string}
   */
  const handleExtractLabel = (item) => item.Descricao

  /**
   * @param {SelectStackStatusType} item
   * @returns {number}
   */
  const handleExtractValue = (item) => item.PilhaStatusID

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
