import { list } from './services/api'
import { SelectBase } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '../SelectBase/types'
import { formatMessage } from 'umi'
import { FailureClassType } from './services/types'


/**
 * 
 * @param {SelectBaseProps<number,FailureClassType>} props
 * @returns {JSX.Element}
 */
export const SelectFailureClass = ({
  ...rest
}) => {

  /**
   * 
   * @param {FailureClassType} item 
   * @returns {string}
   */
  const handleExtractKey = (item) => item.ClasseFalhaID.toString()

  /**
   * 
   * @param {FailureClassType} item
   * @returns {string}
   */
  const handleExtractLabel = (item) => item.Descricao

  /**
   * @param {FailureClassType} item
   * @returns {number}
   */
  const handleExtractValue = (item) => item.ClasseFalhaID

  return (
    <SelectBase
      {...rest}
      list={list}
      extractKey={handleExtractKey}
      extractValue={handleExtractValue}
      extractLabel={handleExtractLabel}
      defaultAllValue={-1}
      placeholder={formatMessage({ id: 'field.maintenanceDetails.failureClass' })}
    />
  )
}
