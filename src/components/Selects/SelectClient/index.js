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
export const SelectClient = ({
  ...rest
}) => {

  /**
   * 
   * @param {ClientType} item 
   * @returns {string}
   */
  const handleExtractKey = (item) => item.ClienteID.toString()

  /**
   * 
   * @param {ClientType} item
   * @returns {string}
   */
  const handleExtractLabel = (item) => item.Nome

  /**
   * @param {ClientType} item
   * @returns {number}
   */
  const handleExtractValue = (item) => item.ClienteID

  return (
    <SelectBase
      {...rest}
      list={list}
      extractKey={handleExtractKey}
      extractValue={handleExtractValue}
      extractLabel={handleExtractLabel}
      defaultAllValue={-1}
      placeholder={formatMessage({ id: 'flow.placeholder.client' })}
    />
  )
}
