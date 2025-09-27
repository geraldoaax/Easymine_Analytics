import { list } from './services/api'
import { SelectBase } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '../SelectBase/types'
import { formatMessage } from 'umi'
import { SelectStackWithBreakType } from './services/types'


/**
 * 
 * @param {SelectBaseProps<number,SelectStackWithBreakType>} props
 * @returns {JSX.Element}
 */
export const SelectStackWithBreak = ({
  done,
  ...rest
}) => {

  /**
   * 
   * @param {SelectStackWithBreakType} item 
   * @returns {string}
   */
  const handleExtractKey = (item) => String(item.PilhaID)

  /**
   * 
   * @param {SelectStackWithBreakType} item
   * @returns {string}
   */
  const handleExtractLabel = (item) => item.Descricao

  /**
   * @param {SelectStackWithBreakType} item
   * @returns {number}
   */
  const handleExtractValue = (item) => item.PilhaID

  return (
    <SelectBase
      {...rest}
      list={() => list({ done })}
      extractKey={handleExtractKey}
      extractValue={handleExtractValue}
      extractLabel={handleExtractLabel}
      defaultAllValue={-1}
      placeholder={formatMessage({ id: 'stack.label.pile' })}
    />
  )
}
