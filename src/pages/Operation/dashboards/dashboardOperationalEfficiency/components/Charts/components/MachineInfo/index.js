import { Empty } from 'antd'
import EfficiencyCard from './components/EfficiencyCard'
import styles from './index.less'

function MachineInfo({ InfoMaquinasCarga }) {
  return (
    <div className={styles.cardsContainer}>
      {!InfoMaquinasCarga.length && (
        <div
          style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
        >
          <Empty
            imageStyle={{ height: 25 }}
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        </div>
      )}
      {InfoMaquinasCarga.map(machine => (
        <EfficiencyCard
          machineData={machine}
          key={machine.EquipamentoCargaID}
        />
      ))}
    </div>
  )
}

export default MachineInfo
