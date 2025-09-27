import { list } from './services/api'
import { OccurrenceType } from './services/types'
import { formatMessage } from 'umi'
import { SelectBase, } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '@/components/Selects/SelectBase/types'


/**
 * 
 * @param {SelectBaseProps<number, OccurrenceType>} props 
 * @returns {JSX.Element}
 */
const Select = (props) => {
  return <SelectBase
    {...props}
  />
}


/**
 * @typedef {object} SelectOccurrenceTypeAditionalProps
 * @property {number[]} [blacklist=[]]
 * @property {number[]} [whitelist=[]]
 *  
 * @param {SelectBaseProps<number> & SelectOccurrenceTypeAditionalProps} props 
 * @returns {JSX.Element} 
 */
export const SelectOccurrenceTypeHO = ({
  blacklist = [],
  whitelist = [],
  ...rest
}) => {

  const handleList = async () => {
    return list()
  }

  /**
   * 
   * @param { OccurrenceType[]} data 
   * @returns 
   */

  return (

    <Select
      {...rest}
      list={handleList}
      extractKey={(item) => item.OcorrenciaTipoID.toString()}
      extractLabel={(item) => item.Descricao}
      extractValue={(item) => item.OcorrenciaTipoID}
      defaultAllValue={-1}
      placeholder={formatMessage({
        id: 'select.an.option',
      })}
    />
  )
}
