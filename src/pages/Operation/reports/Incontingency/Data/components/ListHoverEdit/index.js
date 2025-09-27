import styles from './index.less'
import moment from 'moment'
import { formatMessage } from 'umi'

export const ListHoverEdit = ({ data }) => {
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th className={styles.columnType}>
            {formatMessage({ id: 'field.states' })}
          </th>
          <th className={styles.column}>
            {formatMessage({ id: 'field.hour.start' })}
          </th>
          <th className={styles.column}>
            {formatMessage({ id: 'field.hour.end' })}
          </th>
          <th className={styles.column}>
            {formatMessage({ id: 'field.duration' })}
          </th>
        </tr>
      </thead>
      <tbody>
        {data.map(item => (
          <tr key={item.OcorrenciaID}>
            <td className={styles.columnType}>{item.OcorrenciaTipo}</td>
            <td className={styles.column}>
              {moment.utc(item.DataHoraInicioOcorrencia).format('HH:mm:ss')}
            </td>
            <td className={styles.column}>
              {moment.utc(item.DataHoraFimOcorrencia).format('HH:mm:ss')}
            </td>
            <td className={styles.column}>
              {moment.utc(item.Tempo).format('HH:mm:ss')}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
