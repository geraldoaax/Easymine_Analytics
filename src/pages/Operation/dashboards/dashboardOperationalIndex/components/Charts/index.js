import React, { useContext, useMemo } from 'react'
import { Spin } from 'antd'

import ChartContainer from '@/components/Dashboard/ChartContainer'
import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'
import AntColumnChart from './components/chart'

import { OperationalIndexContext } from '../../contexts/OperationalIndexContext'

import styles from './index.less'

/**
 * Calcula o total para diferentes indicadores operacionais
 * @param {string} indicator - Tipo do indicador (PH, PHEF, DF, UF, RO)
 * @param {number} HC - Horas Calendário
 * @param {number} HM - Horas Manutenção
 * @param {number} HT - Horas Trabalhadas
 * @param {number} HTEF - Horas Trabalhadas Efetivas
 * @param {number} PD - Produção
 * @returns {string|number} Valor calculado do indicador
 */
function getTotal(indicator, HC, HM, HT, HTEF, PD) {
  // Horas Disponíveis
  const HD = HC - HM
  // Mapeia os cálculos para cada tipo de indicador
  const calcs = {
    PH: () => (HT > 0 ? PD / HT : 0),
    PHEF: () => (HTEF > 0 ? PD / HTEF : 0),
    DF: () => (HC > 0 ? (HD / HC) * 100 : 0),
    UF: () => (HD > 0 ? (HT / HD) * 100 : 0),
    RO: () => {
      const DF = HC > 0 ? (HD / HC) * 100 : 0
      const UF = HD > 0 ? (HT / HD) * 100 : 0
      return (DF * UF) / 100
    },
  }

  // Executa o cálculo correspondente ao indicador ou retorna valor padrão
  return calcs[indicator] ? calcs[indicator]() : 0
}

function Charts() {
  const appContext = useContext(OperationalIndexContext)
  const { data, indicator, equipmentTypeId, loading } = appContext

  if (!data?.length || !indicator) return <EmptyChartArea />

  const chartData = useMemo(() => {
    let totalHC = 0
    let totalHM = 0
    let totalHT = 0
    let totalHTEF = 0
    let totalPD = 0

    const equipmentsTypeFiltered = [...data].filter(
      item => item.EquipamentoTipoID === equipmentTypeId
    )

    equipmentsTypeFiltered.forEach(item => {
      totalHC += item.HC || 0
      totalHM += item.HM || 0
      totalHT += item.HT || 0
      totalHTEF += item.HTEF || 0
      totalPD += item.PD || 0
    })

    const propValue = indicator.value

    const total = {
      Data: 'AC',
      [propValue]: getTotal(
        propValue,
        totalHC,
        totalHM,
        totalHT,
        totalHTEF,
        totalPD
      ),
    }

    return [...equipmentsTypeFiltered, total].map(item => ({
      label: item.Data,
      [propValue]: Number(item[propValue]),
    }))
  }, [data, indicator, equipmentTypeId])

  return (
    <div className={styles.container}>
      {loading && (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      )}
      <ChartContainer
        title={indicator?.label || ''}
        isEmptyComponent={!data.length > 0}
      >
        <AntColumnChart data={chartData} yField={indicator.value} />
      </ChartContainer>
    </div>
  )
}

export default Charts
