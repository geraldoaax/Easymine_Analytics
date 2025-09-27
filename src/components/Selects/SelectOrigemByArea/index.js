import { list } from './services/api'
import { SelectBase } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '../SelectBase/types'
import { formatMessage } from 'umi'
import { OrigemByAreaType } from './services/types'
import { useCallback } from 'react'


/**
 * 
 * @param {SelectBaseProps<number,OrigemByAreaType> & { centerCostClassificationId:number, materialId:number, areaId:number }} props
 * @returns {JSX.Element}
 */
export const SelectOrigemByArea = ({
  centerCostClassificationId,
  materialId,
  areaId,
  ...rest
}) => {

  console.log('SelectOrigemByArea', {
    centerCostClassificationId,
    materialId,
    areaId,
  })


  /**   
   * @returns {Promise<OrigemByAreaType[] | undefined>}
   */
  const handleList = useCallback(async () => {
    return await list({
      AreaID: areaId,
      CentroCustoClassificacaoID: centerCostClassificationId,
      MaterialID: materialId,
    })
  }, [areaId, centerCostClassificationId, materialId])

  /**
   * 
   * @param {OrigemByAreaType} item 
   * @returns {string}
   */
  const handleExtractKey = (item) => item.OrigemID.toString()

  /**
   * 
   * @param {OrigemByAreaType} item
   * @returns {string}
   */
  const handleExtractLabel = (item) => item.Descricao

  /**
   * @param {OrigemByAreaType} item
   * @returns {number}
   */
  const handleExtractValue = (item) => item.OrigemID

  return (
    <SelectBase
      {...rest}
      list={handleList}
      extractKey={handleExtractKey}
      extractValue={handleExtractValue}
      extractLabel={handleExtractLabel}
      defaultAllValue={-1}
      placeholder={formatMessage({ id: 'flow.placeholder.origem' })}
    />
  )
}
