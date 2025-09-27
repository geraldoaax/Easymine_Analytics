import { Table } from 'antd'
import { useState, useContext } from 'react'
import { getColumnSearchProps, searchType } from '@/utils/report/tableUtils'
import { tabColumns } from '../Settings/TabColumns'
import { formatMessage, getLocale } from 'umi'
import styles from './index.less'

import { Pdf } from '../Export/Pdf'
import { Xls } from '@/components/GlobalHeader/ReportExportAlert/components/Xls'
import { Collapsable } from '@/components/Collapsable'
import { Toolbar } from './components/Toolbar'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'
import { EmptyData } from './components/EmptyData'
import { LoadingInfo } from './components/LoadingInfo'

import { ReportContext } from '../Context/ReportContext'

export const Data = () => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')

  const {
    filteredData,
    loading,
    contents,
    imperativeFiltersValues,
  } = useContext(ReportContext)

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

  const contentsColumns = contents.map(item => ({
    title: item.Descricao,
    name: item.Descricao,
    width: 100,
    align: 'center',
    type: searchType.text,
    width: 250,
    sorter: (a, b) => a[item.Descricao] - b[item.Descricao],
  }))

  const allColumns = [...tabColumns, ...contentsColumns]

  const columns = allColumns.map(item => {
    const title = item.title ? item.title : formatMessage({ id: item.titleId })
    const renderText =
      item.title || item.name === 'Massa'
        ? {
            render: text => (
              <span>
                {text.toLocaleString(getLocale(), {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            ),
          }
        : {}
    return {
      width: 200,
      key: item.name,
      dataIndex: item.name,
      align: 'center',
      title,
      ...item,
      ...getColumnSearchProps({
        dataIndex: item.name,
        type: item.type,
        titleID: item.titleId || title,
        searchText,
        searchedColumn,
        handleSearch,
        handleReset,
      }),
      ...renderText,
    }
  })

  if (filteredData.length === 0) {
    return <EmptyData />
  }

  function calcTotalTeores(data) {
    let totalMassa = 0
    let totalTeores = {}

    if (data.length) {
      data.forEach(({ Massa }) => (totalMassa += !isNaN(Massa) ? Massa : 0))

      data.forEach(row => {
        contents.forEach(content => {
          if (!totalTeores[content.Descricao]) {
            totalTeores[content.Descricao] = { total: 0, somaMultiplicador: 0 }
          }

          const porcentagemMassa =
            totalMassa > 0 ? (row.Massa * 100) / totalMassa : 0
          const valTeorNaOrigem = row[content.Descricao]
          const multiplicadorTeor =
            (!isNaN(valTeorNaOrigem) ? valTeorNaOrigem : 0) * porcentagemMassa

          totalTeores[content.Descricao].somaMultiplicador += multiplicadorTeor
          const total = totalTeores[content.Descricao].somaMultiplicador / 100
          totalTeores[content.Descricao].total = total
        })
      })
    }
    return { totalTeores, totalMassa }
  }

  return (
    <div>
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <Toolbar>
            {/* <Pdf /> */}
            <Xls
              description={formatMessage({
                id: 'report.title.export.productionWithContents',
              })}
              type={'ProductionWithContents'}
              parameters={imperativeFiltersValues}
            />
          </Toolbar>
          <TableContainer>
            <Table
              bordered
              size="small"
              scroll={{ y: 668 }}
              columns={columns}
              loading={loading}
              dataSource={filteredData}
              pagination={true}
              summary={data => {
                const { totalMassa, totalTeores } = calcTotalTeores(data)

                return (
                  <>
                    <Table.Summary fixed>
                      <Table.Summary.Row className={styles.rowSummary}>
                        <Table.Summary.Cell index={0} colSpan={4} align="right">
                          TOTAL
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={3} align="center">
                          {totalMassa.toLocaleString(getLocale(), {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </Table.Summary.Cell>
                        {contents.map((item, index) => {
                          const value = totalTeores[item.Descricao]
                            ? totalTeores[item.Descricao].total
                            : 0
                          return (
                            <Table.Summary.Cell
                              index={index + 4}
                              align="center"
                            >
                              {value.toLocaleString(getLocale(), {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </Table.Summary.Cell>
                          )
                        })}
                      </Table.Summary.Row>
                    </Table.Summary>
                  </>
                )
              }}
            />
          </TableContainer>
        </Container>
      </Collapsable>
    </div>
  )
}
