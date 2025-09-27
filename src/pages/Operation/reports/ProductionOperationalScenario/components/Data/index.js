import { useContext } from 'react'
import { Spin } from 'antd'
import { ReportContext } from '../../Context/ReportContext'
import styles from './index.less'

import { EmptyData } from './components/EmptyData'
import PrintPDF from './components/PrintPDF'
import GeneralProductionSpecification from './components/GeneralProductionSpecification'
import ProductivityPerHourSpecification from './components/ProductivityPerHourSpecification'
import SummaryByEquipmentTypeAndModel from './components/SummaryByEquipmentTypeAndModel'
import ProductivityByEquipmentModel from './components/ProductivityByEquipmentModel'
import MainCausesOfDelay from './components/MainCausesOfDelay'
import ProductionPerHour from './components/ProductionPerHour'
import IndicatorsByEquipmentTypeAndModel from './components/IndicatorsByEquipmentTypeAndModel'
import TopProductivityLoadingMachine from './components/TopProductivityLoadingMachine'
import IndicatorsByCargoAndTransportation from './components/IndicatorsByCargoAndTransportation'

export const Data = () => {
  const { fullData, loading } = useContext(ReportContext)

  if (!fullData) return <EmptyData />

  const printPages = [
    <div className={styles.chartsAreaRow}>
      <GeneralProductionSpecification
        width={240}
        data={fullData.produtividadeGeralEspecificacao}
      />
      <ProductivityPerHourSpecification
        width={'calc(100% - 240px)'}
        data={fullData.produtividadePorHoraEspecificacao}
        autoRotate
      />
    </div>,
    <SummaryByEquipmentTypeAndModel
      data={fullData.resumoTipoModelo}
      itemClass={styles.item1}
    />,
    <ProductivityByEquipmentModel
      data={fullData.produtividadePorModelo}
      itemClass={styles.item2}
    />,

    <MainCausesOfDelay
      data={fullData.principaisCausasAtraso}
      itemClass={styles.item3}
    />,
    <ProductionPerHour data={fullData.producaoPorHora} />,

    <IndicatorsByEquipmentTypeAndModel
      data={fullData.indicadoresOpTipoModelo}
      itemClass={styles.item1}
    />,
    <TopProductivityLoadingMachine
      data={fullData.topProdutividadeCarga}
      itemClass={styles.item2}
    />,
    <IndicatorsByCargoAndTransportation
      data={fullData.indicadoresOpCargaTransporte}
      itemClass={styles.item3}
      grid2
    />,
  ]

  return (
    <Spin spinning={loading}>
      <PrintPDF pages={printPages} />
      <div className={styles.container}>
        <div className={styles.chartsAreaRow}>
          <GeneralProductionSpecification
            width="300px"
            data={fullData.produtividadeGeralEspecificacao}
          />
          <ProductivityPerHourSpecification
            width="calc(100% - 300px)"
            data={fullData.produtividadePorHoraEspecificacao}
          />
        </div>

        <div className={styles.chartAreaThreeItemsGrid}>
          <SummaryByEquipmentTypeAndModel
            data={fullData.resumoTipoModelo}
            itemClass={styles.item1}
            useScroll
          />
          <ProductivityByEquipmentModel
            data={fullData.produtividadePorModelo}
            itemClass={styles.item2}
          />
          <MainCausesOfDelay
            data={fullData.principaisCausasAtraso}
            itemClass={styles.item3}
          />
        </div>

        <div className={styles.chartsAreaRow}>
          <ProductionPerHour data={fullData.producaoPorHora} />
        </div>

        <div className={styles.chartAreaThreeItemsGrid}>
          <IndicatorsByEquipmentTypeAndModel
            data={fullData.indicadoresOpTipoModelo}
            itemClass={styles.item1}
            useScroll
          />
          <TopProductivityLoadingMachine
            data={fullData.topProdutividadeCarga}
            itemClass={styles.item2}
          />
          <IndicatorsByCargoAndTransportation
            data={fullData.indicadoresOpCargaTransporte}
            itemClass={styles.item3}
          />
        </div>
      </div>
    </Spin>
  )
}
