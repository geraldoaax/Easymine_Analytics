import { list } from './services/api'
import { ActivityClassification } from './services/types'
import { formatMessage } from 'umi'
import { SelectBase, } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '@/components/Selects/SelectBase/types'


/**
 * 
 * @param {SelectBaseProps<number, ActivityClassification>} props 
 * @returns {JSX.Element}
 */
const Select = (props) => {
  return <SelectBase
    {...props}
  />
}


/**
 * @typedef {object} SelectActivityClassificationAditionalProps
 * @property {number} sectorId
 * @property {boolean} [onlyWithMaterial=false]
 * @property {number[]} [blacklist=[]]
 * @property {number[]} [whitelist=[]]
 *  
 * @param {SelectBaseProps<number> & SelectActivityClassificationAditionalProps} props 
 * @returns {JSX.Element} 
 */
export const SelectActivityClassification = ({
  sectorId,
  onlyWithMaterial = false,
  blacklist = [],
  whitelist = [],
  ...rest
}) => {

  const handleList = async () => {
    return list({ onlyWithMaterial })
  }

  /**
   * 
   * @param { ActivityClassification[]} data 
   * @returns 
   */
  const handleFilter = (data) => {

    if (whitelist && whitelist.length > 0) {
      return data.filter(item =>
        whitelist.find(id => item.CentroCustoClassificacaoID === id)
      )
    }

    return data.filter(
      item =>
        item.Ativo === true &&
        (sectorId ? sectorId === item.SetorID : true) &&
        ((blacklist.length === 0) ||
          !blacklist.find(
            id => item.CentroCustoClassificacaoID === id
          ))
    )
  }

  return (

    <Select
      {...rest}
      list={handleList}
      extractKey={(item) => item.CentroCustoClassificacaoID.toString()}
      extractLabel={(item) => item.Classificacao}
      extractValue={(item) => item.CentroCustoClassificacaoID}
      defaultAllValue={-1}
      customFilter={handleFilter}
      placeholder={formatMessage({
        id: 'activity.select.validationCostCenter',
      })}
    />
  )
}
