import styles from './index.less'
import { formatMessage } from 'umi'

export const ListHoverID = ({ data }) => {
  const itens = [
    {
      description: formatMessage({ id: 'dmt.empty' }),
      value: `${data.DistanciaVazioMetros} m`,
    },
    {
      description: formatMessage({ id: 'dmt.full' }),
      value: `${data.DistanciaCheioMetros} m`,
    },
    {
      description: formatMessage({ id: 'velocity.empty' }),
      value: `${data.VelVazioKMH} km/h`,
    },
    {
      description: formatMessage({ id: 'velocity.full' }),
      value: `${data.VelCheioKMH} km/h`,
    },
    { description: formatMessage({ id: 'mass' }), value: `${data.Massa} ton` },
    {
      description: formatMessage({ id: 'equipment.charge' }),
      value: `${data.EquipamentoCarga}`,
    },
  ]
  return (
    <table>
      <tbody>
        {itens.map(item => (
          <tr>
            <td>{item.description}</td>
            <td className={styles.itemValue}>
              <strong>{item.value}</strong>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
