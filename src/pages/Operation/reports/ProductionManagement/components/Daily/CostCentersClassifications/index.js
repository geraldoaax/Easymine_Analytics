import { useContext, useMemo, useState } from 'react'
import { formatMessage, getLocale } from 'umi'
import { Table } from 'antd'

import { ReportContext } from '../../../Context/ReportContext'
import { getColumnSearchProps } from '@/utils/report/tableUtils'
import { formatNum, tabColumns, tabColumnsMap } from './settings/tabColumns'
import styles from './index.less'

const CostCentersClassifications = ({ loading, showDefinedByParameter }) => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')
  const { filteredDataDaily, costCenterIDs } = useContext(ReportContext)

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

  const columns = tabColumns.map(item => {
    return {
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
    }
  })

  const data = useMemo(() => {
    if (!Array.from(filteredDataDaily).length)
      return {
        favoritesCostCenter: [],
        restCostCenter: [],
      }
    const resumeData = filteredDataDaily.reduce((acc, cur) => {
      const CostCenterCID = cur.CentroCustoClassificacaoID
      if (!acc[CostCenterCID]) {
        acc[CostCenterCID] = {
          CentroCustoClassificacaoID: CostCenterCID,
          CentroCustoClassificacao: cur.CentroCustoClassificacao,
          Realizado: 0,
          sumDMT: 0,
          DMT: 0,
          Viagens: 0,
        }
      }
      acc[CostCenterCID].Viagens += cur.Viagens
      acc[CostCenterCID].Realizado += cur.Realizado
      acc[CostCenterCID].sumDMT += cur.MediaProdutoDMT
      acc[CostCenterCID].DMT = acc[CostCenterCID].Realizado
        ? acc[CostCenterCID].sumDMT / acc[CostCenterCID].Realizado
        : 0

      return acc
    }, {})

    return {
      favoritesCostCenter: Object.values(resumeData).filter(item =>
        costCenterIDs.includes(item.CentroCustoClassificacaoID)
      ),
      restCostCenter: Object.values(resumeData).filter(
        item => !costCenterIDs.includes(item.CentroCustoClassificacaoID)
      ),
    }
  }, [filteredDataDaily])

  // se não for a exibição dos centros definidos no parâmetro, e não houver outros centros, não exibe a tabela
  if (!showDefinedByParameter && !data.restCostCenter.length) {
    return <></>
  }

  return (
    <Table
      bordered
      size="small"
      columns={columns}
      loading={loading}
      dataSource={(showDefinedByParameter
        ? data.favoritesCostCenter
        : data.restCostCenter
      ).map(tabColumnsMap)}
      pagination={
        (showDefinedByParameter
          ? data.favoritesCostCenter.length
          : data.restCostCenter.length) > 10
      }
      scroll={{ y: 668 }}
      summary={tableData => {
        const totalTravels = tableData.reduce(
          (acc, cur) => (acc += cur.Viagens),
          0
        )
        const totalMass = tableData.reduce(
          (acc, cur) => (acc += cur.valorRealizado),
          0
        )
        const totalProduct = tableData.reduce(
          (acc, cur) => (acc += cur.valorRealizado * cur.valorDMT),
          0
        )
        const avgDmtTotal = totalMass ? totalProduct / totalMass : 0
        return (
          <>
            <Table.Summary fixed>
              <Table.Summary.Row className={styles.rowSummary}>
                <Table.Summary.Cell key={0} index={0} align="right">
                  <strong>
                    {String(
                      formatMessage({ id: 'appointments.label.total' })
                    ).toLocaleUpperCase(getLocale())}
                  </strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell key={1} index={1} align="center">
                  <strong>{formatNum(totalMass)}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell key={2} index={2} align="center">
                  <strong>{formatNum(avgDmtTotal)}</strong>
                </Table.Summary.Cell>
                <Table.Summary.Cell key={3} index={3} align="center">
                  <strong>{totalTravels}</strong>
                </Table.Summary.Cell>
              </Table.Summary.Row>
            </Table.Summary>
          </>
        )
      }}
    />
  )
}

export default CostCentersClassifications
