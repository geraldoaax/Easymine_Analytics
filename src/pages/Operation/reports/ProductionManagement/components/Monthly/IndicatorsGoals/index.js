import { useContext, useMemo, useState } from 'react'
import { formatMessage, getLocale } from 'umi'
import { Table } from 'antd'

import { ReportContext } from '../../../Context/ReportContext'
import { getColumnSearchProps } from '@/utils/report/tableUtils'
import { formatNum, tabColumns, tabColumnsMap } from './settings/tabColumns'
import styles from './index.less'
import TrafficLight from '../../TrafficLight'

const IndicatorsGoals = () => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')
  const { indicatorsFullData, loading } = useContext(ReportContext)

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
    title: (
      <span className={styles.columnTitle}>
        {formatMessage({ id: item.titleId })}
      </span>
    ),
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

  function getDifferences(real, goal) {
    const diff = real - goal
    const diffPercent = goal ? (diff / goal) * 100 : 0
    return { diff, diffPercent }
  }

  const data = useMemo(() => {
    if (!Array.from(indicatorsFullData).length) return []
    const resumeData = indicatorsFullData.reduce((acc, cur) => {
      const classFrotaID = `${cur.ClassificacaoID}-${cur.FrotaID}`
      if (!acc[classFrotaID]) {
        acc[classFrotaID] = {
          ClassificacaoID: cur.ClassificacaoID,
          Classificacao: cur.Classificacao,
          Frota: cur.Frota,
          FrotaID: cur.FrotaID,
          HC_TOTAL: 0,
          HM_TOTAL: 0,
          HT_TOTAL: 0,
          PD_TOTAL: 0,
          DF_REAL: 0,
          DF_META: 0,
          SUM_DF_META: 0,
          DF_DIF: 0,
          DF_DIF_PERCENT: 0,
          DF_FAROL: 0,
          UF_REAL: 0,
          UF_META: 0,
          SUM_UF_META: 0,
          UF_DIF: 0,
          UF_DIF_PERCENT: 0,
          UF_FAROL: 0,
          PD_REAL: 0,
          PD_META: 0,
          SUM_PD_META: 0,
          PD_DIF: 0,
          PD_DIF_PERCENT: 0,
          PD_FAROL: 0,
          VEL_KmH_REAL: cur.ClassificacaoID === 24 ? 0 : null,
          SUM_VEL_KmH_REAL: cur.ClassificacaoID === 24 ? 0 : null,
          ciclos: 0,
          count_rows: 0,
        }
      }
      const classFrota = acc[classFrotaID]
      classFrota.count_rows++

      // SOMA DOS INDICADORES
      classFrota.HC_TOTAL += cur.HC_TOTAL
      classFrota.HM_TOTAL += cur.HM_TOTAL
      classFrota.HT_TOTAL += cur.HT_TOTAL
      classFrota.PD_TOTAL += cur.PD_TOTAL

      const HC = classFrota.HC_TOTAL
      const HM = classFrota.HM_TOTAL
      const HT = classFrota.HT_TOTAL
      const PD = classFrota.PD_TOTAL

      // SOMA DOS REALIZADOS
      const HC_SUB_HM = (HC || 0) - (HM || 0)
      classFrota.DF_REAL = HC ? (HC_SUB_HM / HC) * 100 : 0
      classFrota.UF_REAL = HC_SUB_HM ? (HT / HC_SUB_HM) * 100 : 0
      classFrota.PD_REAL = HT ? PD / HT : 0

      // SOMA DAS METAS
      classFrota.SUM_DF_META += cur.DF_META
      classFrota.DF_META = classFrota.SUM_DF_META / classFrota.count_rows
      classFrota.SUM_UF_META += cur.UF_META
      classFrota.UF_META = classFrota.SUM_UF_META / classFrota.count_rows
      classFrota.SUM_PD_META += cur.PD_META
      classFrota.PD_META = classFrota.SUM_PD_META / classFrota.count_rows

      // SOMA DAS DIFERENÇAS E FARÓIS
      const dfDiffs = getDifferences(classFrota.DF_REAL, classFrota.DF_META)
      classFrota.DF_DIF = dfDiffs.diff
      classFrota.DF_DIF_PERCENT = dfDiffs.diffPercent
      classFrota.DF_FAROL = dfDiffs.diff >= 0 ? 1 : 0

      const ufDiffs = getDifferences(classFrota.UF_REAL, classFrota.UF_META)
      classFrota.UF_DIF = ufDiffs.diff
      classFrota.UF_DIF_PERCENT = ufDiffs.diffPercent
      classFrota.UF_FAROL = ufDiffs.diff >= 0 ? 1 : 0

      const pdDiffs = getDifferences(classFrota.PD_REAL, classFrota.PD_META)
      classFrota.PD_DIF = pdDiffs.diff
      classFrota.PD_DIF_PERCENT = pdDiffs.diffPercent
      classFrota.PD_FAROL = pdDiffs.diff >= 0 ? 1 : 0

      classFrota.ciclos += cur.Ciclos ? cur.Ciclos : 0

      if (cur.ClassificacaoID === 24) {
        classFrota.SUM_VEL_KmH_REAL += cur.SomaMediasVel
        classFrota.VEL_KmH_REAL = classFrota.ciclos
          ? classFrota.SUM_VEL_KmH_REAL / classFrota.ciclos
          : 0
      }
      return acc
    }, {})

    return Object.values(resumeData)
  }, [indicatorsFullData])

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
        const totals = tableData.reduce(
          (acc, cur) => {
            acc.totalRows += cur.count_rows

            acc.HC_TOTAL += cur.HC_TOTAL
            acc.HM_TOTAL += cur.HM_TOTAL
            acc.HT_TOTAL += cur.HT_TOTAL
            acc.PD_TOTAL += cur.PD_TOTAL

            // SOMA DOS REALIZADOS
            const HC_SUB_HM = (acc.HC_TOTAL || 0) - (acc.HM_TOTAL || 0)
            acc.DF.Realizado = acc.HC_TOTAL
              ? (HC_SUB_HM / acc.HC_TOTAL) * 100
              : 0
            acc.UF.Realizado = HC_SUB_HM ? (acc.HT_TOTAL / HC_SUB_HM) * 100 : 0
            acc.PD.Realizado = acc.HT_TOTAL ? acc.PD_TOTAL / acc.HT_TOTAL : 0

            // SOMA DAS METAS
            acc.SUM_DF_META += cur.SUM_DF_META
            acc.DF.Meta = acc.SUM_DF_META / acc.totalRows
            acc.SUM_UF_META += cur.SUM_UF_META
            acc.UF.Meta = acc.SUM_UF_META / acc.totalRows
            acc.SUM_PD_META += cur.SUM_PD_META
            acc.PD.Meta = acc.SUM_PD_META / acc.totalRows

            if (cur.ClassificacaoID == 24) {
              acc.ciclos += cur.ciclos ? cur.ciclos : 0
              acc.sum_vel_KmH += cur.SUM_VEL_KmH_REAL ? cur.SUM_VEL_KmH_REAL : 0
              acc.vel_KmH = acc.ciclos ? acc.sum_vel_KmH / acc.ciclos : 0
            }
            return acc
          },
          {
            HC_TOTAL: 0,
            HM_TOTAL: 0,
            HT_TOTAL: 0,
            PD_TOTAL: 0,
            SUM_DF_META: 0,
            SUM_UF_META: 0,
            SUM_PD_META: 0,
            totalRows: 0,
            ciclos: 0,
            sum_vel_KmH: 0,
            vel_KmH: 0,
            DF: {
              Realizado: 0,
              Meta: 0,
            },
            UF: {
              Realizado: 0,
              Meta: 0,
            },
            PD: {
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

                {Object.values({
                  DF: totals.DF,
                  UF: totals.UF,
                  PD: totals.PD,
                }).map((total, index) => {
                  const { diff, diffPercent } = getDifferences(
                    total.Realizado,
                    total.Meta
                  )
                  return (
                    <>
                      <Table.Summary.Cell index={index} align="center">
                        <strong>{formatNum(total.Realizado)}</strong>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={index} align="center">
                        <strong>{formatNum(total.Meta)}</strong>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={index} align="center">
                        <strong>{formatNum(diff)}</strong>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={index} align="center">
                        <strong>{formatNum(diffPercent)}</strong>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={index} align="center">
                        {tableData.length ? (
                          <TrafficLight goalAchieved={diff >= 0} />
                        ) : (
                          <></>
                        )}
                      </Table.Summary.Cell>
                    </>
                  )
                })}
                <Table.Summary.Cell key={0} index={0} align="center">
                  <strong>{formatNum(totals.vel_KmH)}</strong>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          </>
        )
      }}
    />
  )
}

export default IndicatorsGoals
