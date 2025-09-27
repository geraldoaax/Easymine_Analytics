import { List } from 'antd'
import { AlertItem } from '../AlertItem'
import { TInfractionAlertItem } from '../../service/types'


/**
 * 
 * @param {Object} props 
 * @param {TInfractionAlertItem[]} props.data
 * @param {(id: string)=>void} [props.onConfirm]
 * @returns 
 */
export const ListAlert = ({ data, onConfirm }) => {

  return (
    <List>
      {data.map(item => (
        <AlertItem
          key={item.ID}
          id={item.ID}
          tag={item.Equipamento}
          startDate={item.Data}
          occurrence={item.Ocorrencia}
          operator={item.Operador}
          speed={item.Velocidade}
          duration={item.Duracao}
          onConfirm={onConfirm}
        />
      ))}
    </List>
  )
}
