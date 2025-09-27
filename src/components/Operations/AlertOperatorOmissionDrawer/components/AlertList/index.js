import { List } from 'antd'
import { AlertItem } from '../AlertItem'
import { TOmissionAlertItem } from '../../service/types'
import { formatMessage } from 'umi'

/**
 * 
 * @param {Object} props 
 * @param {TOmissionAlertItem[]} props.data
 * @param {(id: string)=>void} [props.onConfirm]
 * @returns 
 */
export const ListAlert = ({ data, onConfirm }) => {



  return (
    <List>
      {data.map(item => (
        <AlertItem
          key={String(item.Id)}
          id={String(item.Id)}
          tag={item.Tag}
          startDate={item.DataHoraInicio}
          usuario={item.Operador}
          ocorrencia={item.Descricao}
          color={item.Cor}
          occurenceAlertId={item.OcorrenciaAlertaID}
          description={item.LigadoParado ? formatMessage({ id: 'alert.status.on.stopped' }) : formatMessage({ id: 'alert.status.wo.activity.movement' })}
          onConfirm={onConfirm}
        />
      ))}
    </List>
  )
}
