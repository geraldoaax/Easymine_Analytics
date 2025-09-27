import { List } from 'antd'
import { AlertItem } from '../AlertItem'
import { TSelectMaterialAlertItem } from '../../service/types'


/**
 * 
 * @param {Object} props 
 * @param {TSelectMaterialAlertItem[]} props.data
 * @param {(id: string)=>void} [props.onConfirm]
 * @returns 
 */
export const ListAlert = ({ data, onConfirm }) => {

  return (
    <List>
      {data.map(item => (
        <AlertItem
          key={String(item.OperacaoID)}
          id={String(item.OperacaoID)}
          tagTransport={item.TagTransporte}
          tagCarga={item.TagCarga}
          startDate={item.DataInicio}
          origem={item.Origem}
          destino={item.Destino}
          material={item.Material}
          dataAceiteEmbarcado={item.DataAceiteEmbarcado}
          onConfirm={onConfirm}
        />
      ))}
    </List>
  )
}
