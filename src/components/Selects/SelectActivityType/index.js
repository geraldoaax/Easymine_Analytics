import { list } from './services/api'
import { SelectBase } from '@/components/Selects/SelectBase'
import { SelectBaseProps } from '@/components/Selects/SelectBase/types'
import { ActivityType } from './services/types'
import { formatMessage } from '@/utils/locale'


/**
 * 
 * @param {SelectBaseProps<number, ActivityType>} props 
 * @returns {JSX.Element}
 */
const Select = (props) => {
  return <SelectBase
    {...props}
  />
}


/**
 * 
 * @param {SelectBaseProps} props 
 * @returns {JSX.Element}
 */
export const SelectActivityType = ({
  ...rest
}) => {

  return (
    <Select
      {...rest}
      list={list}
      extractKey={(item) => item.FrenteTipoID.toString()}
      extractLabel={(item) => item.Descricao}
      extractValue={(item) => item.FrenteTipoID}
      defaultAllValue={-1}
      placeholder={formatMessage({
        id: 'activity.placeholder.selectActivityType',
      })}
    />
  )
}
