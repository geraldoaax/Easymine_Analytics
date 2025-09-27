import { List } from 'antd'
import { AlertItem } from '../AlertItem'
import { TLoadingTippingOutFenceAlertItem } from '../../service/types'


/**
 * 
 * @param {Object} props 
 * @param {TLoadingTippingOutFenceAlertItem[]} props.data
 * @param {(id: string)=>void} [props.onConfirm]
 * @returns 
 */
export const ListAlert = ({ data, onConfirm }) => {

  return (
    <List>
      {data.map(item => (
        <AlertItem
          key={String(item.ControleHoraConfirmacaoLocalID)}
          id={String(item.ControleHoraConfirmacaoLocalID)}
          tag={item.Tag}
          startDate={item.DataConfirmacao}
          local={item.Local}
          usuario={item.Usuario}
          ocorrencia={item.Ocorrencia}
          ocorrenciaTipoID={item.OcorrenciaTipoID}
          onConfirm={onConfirm}
        />
      ))}
    </List>
  )
}
