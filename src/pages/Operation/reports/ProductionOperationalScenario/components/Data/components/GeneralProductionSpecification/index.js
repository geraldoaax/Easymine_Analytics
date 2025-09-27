import React, { useMemo } from 'react'
import { formatMessage } from 'umi'
import { ChartNoData } from '../ChartNoData'
import styles from './index.less'

function GeneralProductionSpecification({ data = [], width }) {
  const dataChart = useMemo(() => {
    const cloneData = [...data]

    let fullData = []
    let restData = []

    if (cloneData.length % 2 === 0) {
      fullData = cloneData
    } else {
      restData = [cloneData.pop()]
      fullData = cloneData
    }

    return {
      fullData,
      restData,
    }
  }, [data])

  const noData =
    data.length == 1 && String(data[0].EspecMaterial).toUpperCase() == 'TOTAL'

  return (
    <section className={styles.container} style={{ width }}>
      <h1 className={styles.title}>
        {formatMessage({
          id: 'productionOperationalScenario.generalProduction',
        })}
      </h1>
      <div className={styles.gridContainer}>
        {noData ? (
          <ChartNoData />
        ) : (
          <>
            <div className={styles.grid}>
              {dataChart.fullData.map((item, index) => (
                <DataCard
                  title={item.EspecMaterial}
                  value={item.Massa}
                  key={index}
                />
              ))}
            </div>
            <div className={styles.gridCenter}>
              {dataChart.restData.map((item, index) => (
                <DataCard
                  title={item.EspecMaterial}
                  value={item.Massa}
                  key={index}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default GeneralProductionSpecification

const DataCard = ({ title, value }) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardValue}>{value}</p>
    </div>
  )
}
