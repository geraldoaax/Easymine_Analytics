import { list } from './services/api'
import { SelectBase } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '../SelectBase/types'
import { formatMessage } from 'umi'
import { AreaOrigemType } from './services/types'


/**
 * 
 * @param {SelectBaseProps<number,AreaOrigemType>} props
 * @returns {JSX.Element}
 */
export const SelectAreaOrigem = ({
  ...rest
}) => {

  /**
   * 
   * @param {AreaOrigemType} item 
   * @returns {string}
   */
  const handleExtractKey = (item) => item.AreaID.toString()

  /**
   * 
   * @param {AreaOrigemType} item
   * @returns {string}
   */
  const handleExtractLabel = (item) => item.Descricao

  /**
   * @param {AreaOrigemType} item
   * @returns {number}
   */
  const handleExtractValue = (item) => item.AreaID

  return (
    <SelectBase
      {...rest}
      list={list}
      extractKey={handleExtractKey}
      extractValue={handleExtractValue}
      extractLabel={handleExtractLabel}
      defaultAllValue={-1}
      placeholder={formatMessage({ id: 'flow.placeholder.area.origem' })}
    />
  )
}
