import { useContext, useMemo, useState } from 'react'
import { formatMessage, getLocale } from 'umi'
import { Table } from 'antd'
import moment from 'moment'

import { ReportContext } from '../../../Context/ReportContext'
import { getColumnSearchProps } from '@/utils/report/tableUtils'
import { formatNum, tabColumns, tabColumnsMap } from './settings/tabColumns'
import TrafficLight from '../../TrafficLight'
import styles from './index.less'

const GoalsCostCentersClassifications = ({ loading }) => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')
  const {
    filteredDataDaily,
    filteredDataMonthly,
    costCenterIDs,
    dailyDates,
  } = useContext(ReportContext)

  const dailySearchIntervalAtTheLimit = useMemo(() => {
    const start = moment(dailyDates.dailyDateStart)
    const end = moment(dailyDates.dailyDateEnd)

    const DAYS_IN_HOURS = 720 // 30 dias * 24 horas
    return end.diff(start, 'hours') < DAYS_IN_HOURS
  }, [dailyDates])

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm()
    setSearchText(selectedKeys[0])
    setSearchedColumn(dataIndex)
  }

  const handleReset = (clearFilters, confirm) => {
    clearFilters()
    setSearchText('')
    setSearchedColumn('')
    confirm()
  }

  const columnMap = item => ({
    width: 200,
    key: item.name,
    dataIndex: item.name,
    align: 'center',
    title: formatMessage({ id: item.titleId }),
    ...item,
    ...getColumnSearchProps({
      dataIndex: item.name,
      type: item.type,
      titleID: item.titleId,
      searchText,
      searchedColumn,
      handleSearch,
      handleReset,
    }),
    render: item.render,
  })

  const columns = tabColumns.map(item => {
    if (item.children) {
      return {
        title: (
          <span className={styles.columnTitle}>
            {formatMessage({ id: item.titleId })}
          </span>
        ),
        children: item.children.map(columnMap),
      }
    }
    return columnMap(item)
  })

  function getDifferences(real, goal) {
    const diff = real - goal
    const diffPercent = goal ? (diff / goal) * 100 : 0
    return { diff, diffPercent }
  }

  function getMetaMes({ CentroCustoClassificacaoID, TipoMaterialID }) {
    return filteredDataMonthly.reduce((acc, cur) => {
      acc +=
        cur.CentroCustoClassificacaoID == CentroCustoClassificacaoID &&
        cur.TipoMaterialID == TipoMaterialID
          ? cur.Meta
          : 0
      return acc
    }, 0)
  }

  function getRealMes(
    { CentroCustoClassificacaoID, TipoMaterialID },
    acumulado = false
  ) {
    return filteredDataMonthly.reduce((acc, cur) => {
      if (acumulado) {
        if (moment(cur.Data).isBefore(moment())) {
          acc +=
            cur.CentroCustoClassificacaoID == CentroCustoClassificacaoID &&
            cur.TipoMaterialID == TipoMaterialID
              ? cur.Realizado
              : 0
        }
        return acc
      }
      acc +=
        cur.CentroCustoClassificacaoID == CentroCustoClassificacaoID &&
        cur.TipoMaterialID == TipoMaterialID
          ? cur.Realizado
          : 0
      return acc
    }, 0)
  }

  const data = useMemo(() => {
    if (!Array.from(filteredDataDaily).length) return []
    const cloneData = [...filteredDataDaily].filter(item =>
      costCenterIDs.includes(item.CentroCustoClassificacaoID)
    )
    const resumeData = cloneData.reduce((acc, cur) => {
      const CostCenterCMaterialID = `${cur.CentroCustoClassificacaoID}-${cur.TipoMaterialID}`
      if (!acc[CostCenterCMaterialID]) {
        acc[CostCenterCMaterialID] = {
          id: CostCenterCMaterialID,
          TipoMaterialID: cur.TipoMaterialID,
          TipoMaterial: cur.TipoMaterial,
          CentroCustoClassificacaoID: cur.CentroCustoClassificacaoID,
          CentroCustoClassificacao: cur.CentroCustoClassificacao,
          DMT: 0,
          sumDMT: 0,
          sumMass: 0,
          // valores PERIODO
          periodoRealizado: 0,
          periodoMeta: 0,
          periodoDiferenca: 0,
          periodoDiferencaPercent: 0,
          // valores ACUMULADO
          acumuladoRealizado: 0,
          acumuladoMeta: 0,
          acumuladoDiferenca: 0,
          acumuladoDiferencaPercent: 0,
          // valores MÊS
          mesRealizado: 0,
          mesMeta: 0,
          mesDiferenca: 0,
          mesDiferencaPercent: 0,
        }
      }
      const costCenterClassMaterial = acc[CostCenterCMaterialID]
      costCenterClassMaterial.periodoRealizado += cur.Realizado

      costCenterClassMaterial.sumDMT += cur.MediaProdutoDMT
      costCenterClassMaterial.sumMass += cur.Realizado

      costCenterClassMaterial.DMT = costCenterClassMaterial.sumMass
        ? costCenterClassMaterial.sumDMT / costCenterClassMaterial.sumMass
        : 0

      return acc
    }, {})

    // pega os valores de meta mensal para inserir no grid
    const result = Object.values(resumeData).map(item => {
      // realizado acumulado e mes vem da busca mensal
      const realMensal = getRealMes(item)
      const realMensalAcc = getRealMes(item, true)

      // só apresenta a meta no periodo se a consulta diária for menor que 30 dias
      if (dailySearchIntervalAtTheLimit) {
        // todos as informações de metas vem da busca mensal
        const metaMensal = getMetaMes(item)

        const {
          diff: periodoDiferenca,
          diffPercent: periodoDiferencaPercent,
        } = getDifferences(item.periodoRealizado, metaMensal)

        const {
          diff: acumuladoDiferenca,
          diffPercent: acumuladoDiferencaPercent,
        } = getDifferences(realMensalAcc, metaMensal)

        const {
          diff: mesDiferenca,
          diffPercent: mesDiferencaPercent,
        } = getDifferences(realMensal, metaMensal)

        return {
          ...item,
          mesRealizado: realMensal,
          acumuladoRealizado: realMensalAcc,

          // metas do periodo mensal
          periodoMeta: metaMensal,
          acumuladoMeta: metaMensal,
          mesMeta: metaMensal,

          periodoDiferenca,
          periodoDiferencaPercent,
          acumuladoDiferenca,
          acumuladoDiferencaPercent,
          mesDiferenca,
          mesDiferencaPercent,
        }
      }

      return {
        ...item,
        mesRealizado: realMensal,
        acumuladoRealizado: realMensalAcc,
        periodoMeta: '-',
        periodoDiferenca: '-',
        periodoDiferencaPercent: '-',
        acumuladoMeta: '-',
        acumuladoDiferenca: '-',
        acumuladoDiferencaPercent: '-',
        mesMeta: '-',
        mesDiferenca: '-',
        mesDiferencaPercent: '-',
      }
    })

    return result
  }, [filteredDataDaily])

  return (
    <Table
      bordered
      size="small"
      columns={columns}
      loading={loading}
      dataSource={data.map(tabColumnsMap)}
      pagination={data.length > 10}
      scroll={{ y: 668 }}
      summary={tableData => {
        let totalMass = 0
        let totalDMT = 0
        const totals = tableData.reduce(
          (acc, cur) => {
            totalMass += cur.sumMass
            totalDMT += cur.sumDMT

            acc.periodo.Realizado += cur.valorPeriodoRealizado
            acc.acumulado.Realizado += cur.valorAcumuladoRealizado
            acc.mes.Realizado += cur.valorMesRealizado

            if (dailySearchIntervalAtTheLimit) {
              acc.periodo.Meta += cur.valorPeriodoMeta
              acc.acumulado.Meta += cur.valorAcumuladoMeta
              acc.mes.Meta += cur.valorMesMeta
            }

            return acc
          },
          {
            periodo: {
              Realizado: 0,
              Meta: 0,
            },
            acumulado: {
              Realizado: 0,
              Meta: 0,
            },
            mes: {
              Realizado: 0,
              Meta: 0,
            },
          }
        )
        return (
          <>
            <Table.Summary fixed>
              <Table.Summary.Row className={styles.rowSummary}>
                <Table.Summary.Cell key={0} index={0} align="right" colSpan={2}>
                  <strong>
                    {String(
                      formatMessage({ id: 'appointments.label.total' })
                    ).toLocaleUpperCase(getLocale())}
                  </strong>
                </Table.Summary.Cell>

                {Object.values(totals).map((total, index) => {
                  const { diff, diffPercent } = dailySearchIntervalAtTheLimit
                    ? getDifferences(total.Realizado, total.Meta)
                    : {}
                  return (
                    <>
                      <Table.Summary.Cell index={index} align="center">
                        <strong>{formatNum(total.Realizado)}</strong>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={index} align="center">
                        <strong>
                          {dailySearchIntervalAtTheLimit
                            ? formatNum(total.Meta)
                            : '-'}
                        </strong>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={index} align="center">
                        <strong>
                          {dailySearchIntervalAtTheLimit
                            ? formatNum(diff)
                            : '-'}
                        </strong>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={index} align="center">
                        <strong>
                          {dailySearchIntervalAtTheLimit
                            ? formatNum(diffPercent)
                            : '-'}
                        </strong>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={index} align="center">
                        {dailySearchIntervalAtTheLimit ? (
                          tableData.length ? (
                            <TrafficLight goalAchieved={diff >= 0} />
                          ) : (
                            <></>
                          )
                        ) : (
                          '-'
                        )}
                      </Table.Summary.Cell>
                    </>
                  )
                })}
                <Table.Summary.Cell key={0} index={0} align="center">
                  <strong>
                    {formatNum(totalMass ? totalDMT / totalMass : 0)}
                  </strong>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          </>
        )
      }}
    />
  )
}

export default GoalsCostCentersClassifications
