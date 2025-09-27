import React, { useContext, useMemo } from 'react'
import { formatMessage, getLocale } from 'umi'
import { Spin } from 'antd'
import moment from 'moment'

import { Collapsable } from '@/components/Collapsable'
import { getDefaultDateFormat } from '@/utils/report/tableUtils'
import ColumnChart from './components/ColumnChart'
import DualAxesChart from './components/DualAxesChart'
import { ReportContext } from '../../Context/ReportContext'
import styles from './index.less'

const TITLE = {
  PLAN: formatMessage({
    id: 'productionManagement.planned',
  }),
  EXEC: formatMessage({
    id: 'productionManagement.executed',
  }),
  GOAL_ACHV: formatMessage({
    id: 'productionManagement.goal.accomplished',
  }),
  EXEC_ACC_MONTH: formatMessage({
    id: 'productionManagement.executed.accumulated.month',
  }),
  PLAN_ACC_MONTH: formatMessage({
    id: 'productionManagement.planned.accumulated.month',
  }),
  TOTAL_PLAN_MONTH: formatMessage({
    id: 'productionManagement.total.planned.month',
  }),
  CLOSING_FORECAST: formatMessage({
    id: 'productionManagement.closing.forecast',
  }),
}

const Charts = () => {
  const {
    filteredDataMonthly,
    costCenterIDs,
    viewTbuTbs,
    loading,
  } = useContext(ReportContext)

  const chartsData = useMemo(() => {
    const dailyResult = filteredDataMonthly.reduce((acc, cur) => {
      if (costCenterIDs.includes(cur.CentroCustoClassificacaoID)) {
        const dataMeta = moment(cur.Data).format(getDefaultDateFormat())
        const metaAtual = {
          PeriodoID: String(cur.PeriodoID),
          TipoMaterialID: String(cur.TipoMaterialID),
          CentroCustoClassificacaoID: String(cur.CentroCustoClassificacaoID),
          EquipamentoProprietarioID: String(cur.EquipamentoProprietarioID),
          Data: dataMeta,
        }
        if (!acc[dataMeta]) {
          acc[dataMeta] = {
            label: dataMeta,
            planejado: cur.Meta,
            executado: cur.Realizado,
            metas: [metaAtual],
          }
        } else {
          const metaDia = acc[dataMeta]
          const metaJaAdicionada = metaDia.metas.find(
            item =>
              String(item.PeriodoID) === String(cur.PeriodoID) &&
              String(item.TipoMaterialID) === String(cur.TipoMaterialID) &&
              String(item.CentroCustoClassificacaoID) ===
                String(cur.CentroCustoClassificacaoID) &&
              String(item.EquipamentoProprietarioID) ===
                String(cur.EquipamentoProprietarioID)
          )
          if (!metaJaAdicionada) {
            metaDia.metas.push(metaAtual)
            metaDia.planejado += cur.Meta
          }
          metaDia.executado += cur.Realizado
        }
      }
      return acc
    }, {})

    const sortedData = Object.values(dailyResult).sort(
      (a, b) =>
        moment(a.label, getDefaultDateFormat()).valueOf() -
        moment(b.label, getDefaultDateFormat()).valueOf()
    )

    const totalDias = sortedData.length

    // graf. diario
    let metaAcumulada = 0
    let realAcumulado = 0
    let diasAnteriores = 0
    const dailyValues = [...sortedData].map(dia => {
      if (moment(dia.label, getDefaultDateFormat()).isBefore(moment())) {
        diasAnteriores++

        const sobra = dia.executado - dia.planejado
        if (sobra > 0) {
          realAcumulado += sobra
        }
        const falta = dia.planejado - dia.executado
        if (falta > 0) {
          metaAcumulada += falta
        }

        return dia
      }

      const diasRestantes = totalDias - diasAnteriores
      const metaDistribuida = diasRestantes
        ? (metaAcumulada - realAcumulado) / diasRestantes
        : 0

      return {
        ...dia,
        planejado: metaDistribuida
          ? dia.planejado + metaDistribuida
          : dia.planejado,
      }
    })

    // graf. mensal - Considera as movimentações até o dia anterior
    const momentDiaAtualHora0 = moment().startOf('day')
    const monthValues = [...sortedData].reduce(
      (acc, cur) => {
        const momentDiaMeta = moment(cur.label, getDefaultDateFormat())
        // dia da meta é anterior ao dia atual ás 00:00:00
        if (momentDiaMeta.isBefore(momentDiaAtualHora0)) {
          acc.diasAnteriores++
          acc.realMesAcumulado += cur.executado
        }
        acc.planMesAcumulado += cur.planejado
        acc.planMesTotal += cur.planejado
        return acc
      },
      {
        realMesAcumulado: 0,
        planMesAcumulado: 0,
        planMesTotal: 0,
        prevFechamento: 0,
        diasAnteriores: 0,
      }
    )

    const diasRestantes = totalDias - monthValues.diasAnteriores
    const mediaMovPorDia =
      monthValues.diasAnteriores > 0
        ? monthValues.realMesAcumulado / monthValues.diasAnteriores
        : 0
    const mediaMovParaProxDias = mediaMovPorDia * diasRestantes
    const prevFechamento = monthValues.realMesAcumulado + mediaMovParaProxDias

    return {
      daily: dailyValues.map(dia => ({
        label: dia.label,
        [TITLE.PLAN]: dia.planejado,
        type: dia.executado >= dia.planejado ? TITLE.GOAL_ACHV : TITLE.EXEC,
        value: dia.executado,
      })),
      monthly: [
        {
          label: ' ',
          value: monthValues.realMesAcumulado,
          type: TITLE.EXEC_ACC_MONTH,
        },
        {
          label: ' ',
          value: monthValues.planMesAcumulado,
          type: TITLE.PLAN_ACC_MONTH,
        },
        {
          label: ' ',
          value: monthValues.planMesTotal,
          type: TITLE.TOTAL_PLAN_MONTH,
        },
        {
          label: ' ',
          value: prevFechamento,
          type: TITLE.CLOSING_FORECAST,
        },
      ],
    }
  }, [filteredDataMonthly])

  return (
    <div>
      <Collapsable titleId={'collapse.chart'} open>
        <Spin spinning={loading}>
          <div className={styles.chartsContent}>
            <DualAxesChart
              containerClassName={styles.chartDaily}
              title={`${formatMessage({
                id: 'productionManagement.production.and.planned.chart.title',
              })} - ${String(viewTbuTbs).toUpperCase()}`}
              data={chartsData.daily}
              yField={['value', TITLE.PLAN]}
              firstColorFor={TITLE.GOAL_ACHV}
            />
            <ColumnChart
              containerClassName={styles.chatTotal}
              title={formatMessage({
                id: 'productionManagement.monthly.total.chart.title',
              })}
              data={chartsData.monthly}
            />
          </div>
        </Spin>
      </Collapsable>
    </div>
  )
}

export default Charts

export function formatNum(num) {
  return Intl.NumberFormat(getLocale(), {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(num)
}
