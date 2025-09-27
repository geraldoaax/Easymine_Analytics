import React, { useContext } from 'react'
import { formatMessage, getLocale } from 'umi'
import { Spin } from 'antd'

import EmptyChartArea from '@/components/Dashboard/EmptyChartArea'
import CommonChartsColumn from './components/CommonCharts/Column'
import CommonChartsLine from './components/CommonCharts/Line'
import QueueControlLoadingMachineOrDestination from './components/QueueControlLoadingMachineOrDestination'
import CycleDataLoadingMachine from './components/CycleDataLoadingMachine'
import TransportEquipmentCycleInformation from './components/TransportEquipmentCycleInformation'

import { OperationalControlContext } from '../../Context/OperationalControlContext'

import styles from './index.less'

function Charts() {
  const appContext = useContext(OperationalControlContext)
  const { data, loading } = appContext

  if (!data)
    return (
      <EmptyChartArea
        customLabel={formatMessage({
          id: 'dashboard.filter.emptyChartArea.text.add.filters',
        })}
      />
    )

  const totalMassa = data.movimentacaoTotalTipoMaterial.reduce(
    (acc, item) => acc + item.Massa,
    0
  )

  return (
    <div className={styles.container}>
      {loading && (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      )}
      <div className={styles.containerCharts}>
        <div className={styles.chartsAreaRow}>
          <QueueControlLoadingMachineOrDestination
            data={data.controleFilaCarga}
            useScroll
            width="400px"
            type="load"
          />
          <CommonChartsLine
            data={data.controleFilaPorHora.flatMap(item => [
              {
                Fila: formatMessage({
                  id: 'operationalControl.field.loading.queue',
                }),
                Hora: item.Hora,
                Valor: item.TempoMedioFilaCarga,
              },
              {
                Fila: formatMessage({
                  id: 'operationalControl.field.unloading.queue',
                }),
                Hora: item.Hora,
                Valor: item.TempoMedioFilaDescarga,
              },
            ])}
            titleId="operationalControl.queue.control.last.twenty.four.hours"
            xField="Hora"
            yField="Valor"
            seriesField="Fila"
            width="calc(100% - 410px)"
          />
        </div>
        <div className={styles.chartsAreaRow}>
          <QueueControlLoadingMachineOrDestination
            data={data.controleFilaDescarga}
            useScroll
            width="400px"
            type="unload"
          />
          <CommonChartsColumn
            data={data.producaoPorHora.map(item => ({
              Hora: item.Hora,
              Massa: item.Massa,
              Tipo: formatMessage({
                id: 'operationalControl.field.total.production',
              }),
            }))}
            titleId="operationalControl.production.control.last.twenty.four.hours"
            xField="Hora"
            yField="Massa"
            seriesField="Tipo"
            xFieldFormat={value => ` ${value}h `}
            yAxisGridLine
            showLegend
            width="calc(100% - 410px)"
          />
        </div>
        <div className={styles.chartsAreaRowAdjustableHeight}>
          <CycleDataLoadingMachine data={data.dadosCicloUltimaHora} useScroll />
        </div>
        <div className={styles.chartsAreaRow}>
          <CommonChartsColumn
            data={data.topProdutividade}
            titleId="operationalControl.top.5.productivity"
            xField="Equipamento"
            yField="PDH"
            yFieldAlias="t/h"
            width="400px"
            showLabels
          />
          <CommonChartsLine
            data={data.produtividadeMaquinaCarga}
            titleId="operationalControl.productivity.last.twenty.four.hours"
            xField="Hora"
            yField="PDH"
            yFieldAlias="t/h"
            width="calc(100% - 410px)"
          />
        </div>
        <div className={styles.chartsAreaRow}>
          <CommonChartsColumn
            data={data.topHorasOciosasMaquinaCarga}
            titleId="operationalControl.top.10.idleness.loading.machine"
            xField="Ocorrencia"
            yField="Tempo"
            yFieldAlias={formatMessage({ id: 'field.time' })}
            width="calc(50% - 5px)"
            showLabels
          />
          <CommonChartsLine
            data={data.percentualTempoCarregamento}
            titleId="operationalControl.percentage.loading.time"
            xField="Hora"
            yField="PercentTempoCarga"
            yFieldAlias="%"
            width="calc(50% - 5px)"
          />
        </div>
        <div className={styles.chartsAreaRowAdjustableHeight}>
          <TransportEquipmentCycleInformation
            data={data.equipamentosTransporteInfoCiclo}
            useScroll
          />
        </div>
        <div className={styles.chartsAreaRow}>
          <CommonChartsColumn
            data={data.produtividadeToneladasMovimentadasTurno}
            titleId="operationalControl.productivity.shift"
            xField="Turno"
            yField="Produtividade"
            yFieldAlias="t/h"
            width="calc(25% - 7.5px)"
            color="#1890ff"
            showLabels
          />
          <CommonChartsColumn
            data={data.produtividadeToneladasMovimentadasTurno}
            titleId="operationalControl.production.shift"
            xField="Turno"
            yField="Producao"
            yFieldAlias="ton"
            width="calc(25% - 7.5px)"
            showLabels
          />
          <CommonChartsLine
            data={data.produtividadeCaminhoes}
            titleId="operationalControl.productivity.trucks"
            xField="Hora"
            yField="Produtividade"
            yFieldAlias="t/h"
            width="calc(50% - 5px)"
          />
        </div>
        <div className={styles.chartsAreaRow}>
          <CommonChartsLine
            data={data.movimentacaoTotalTipoMaterial}
            title={
              <div className={styles.titleContainer}>
                <h1 className={styles.title}>
                  {formatMessage({
                    id: 'operationalControl.material.type.movement',
                  })}
                </h1>
                <h1 className={styles.title}>
                  {`${formatMessage({
                    id: 'operationalControl.total.movement',
                  })}: ${Intl.NumberFormat(getLocale(), {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 3,
                  }).format(totalMassa)}`}
                </h1>
              </div>
            }
            xField="Hora"
            yField="Massa"
            seriesField="Material"
            width="calc(50% - 5px)"
          />
          <CommonChartsColumn
            data={data.topHorasOciosasEquipamentosTransporte}
            titleId="operationalControl.top.10.idleness.transport.equipment"
            xField="Ocorrencia"
            yField="Tempo"
            yFieldAlias={formatMessage({ id: 'field.time' })}
            width="calc(50% - 5px)"
            showLabels
          />
        </div>
      </div>
    </div>
  )
}

export default Charts
