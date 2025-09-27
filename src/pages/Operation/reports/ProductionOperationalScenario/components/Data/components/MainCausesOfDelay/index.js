import React, { useMemo } from 'react'
import { getLocale, formatMessage } from 'umi'
import Icon from '@ant-design/icons'
import TruckIcon from './icons/truck'
import MachineIcon from './icons/machine'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

function MainCausesOfDelay({ data = [], itemClass }) {
  const dataChart = useMemo(() => {
    const cloneData = [...data]

    const loadingData = cloneData.filter(item => item.ClassificacaoID === 22)
    const transportData = cloneData.filter(item => item.ClassificacaoID === 24)

    return {
      loadingData,
      transportData,
    }
  }, [data])

  return (
    <section className={styles.container + ' ' + itemClass}>
      <h1 className={styles.title}>
        {formatMessage({
          id: 'productionOperationalScenario.mainCausesOfDelay',
        })}
      </h1>
      <div className={styles.gridContainer}>
        <ListArea
          title={formatMessage({ id: 'appointments.label.sourceEquipment' })}
          data={dataChart.loadingData}
          icon={MachineIcon}
        />
        <ListArea
          title={formatMessage({ id: 'dashboard.equipament.title.transport' })}
          data={dataChart.transportData}
          icon={TruckIcon}
        />
      </div>
    </section>
  )
}

export default MainCausesOfDelay

const ListArea = ({ data = [], title, icon }) => {
  return (
    <div className={styles.listContainer}>
      <div className={styles.listTitleContainer}>
        <Icon component={icon} />
        <h4 className={styles.listTitle}>{title}</h4>
      </div>
      {Array.from(data).length === 0 && <ChartNoData />}
      <ol className={styles.list}>
        {Array.from(data).map((item, index) => (
          <li key={index}>
            <spam>
              {capitalizeFirstLetter(item.Ocorrencia)}
              {' - '}
            </spam>
            <strong>
              {Intl.NumberFormat(getLocale(), {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }).format(item.Porcentagem)}
              %
            </strong>
          </li>
        ))}
      </ol>
    </div>
  )
}

function capitalizeFirstLetter(sentence) {
  if (!sentence) return ''
  const lower = sentence.toLowerCase()
  return lower.charAt(0).toUpperCase() + lower.slice(1)
}
