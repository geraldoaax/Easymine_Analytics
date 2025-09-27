import React, { useContext, useState } from 'react'
import { Table } from 'antd'
import { formatMessage } from 'umi'
import { Collapsable } from '@/components/Collapsable'
import { getColumnSearchProps } from '@/utils/report/tableUtils'
import { ReportContext } from '../../Context/ReportContext'
import { tabColumns } from '../../Settings/TabColumns'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'

const StatusGPSTable = () => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')

  const appContext = useContext(ReportContext)
  const { filteredData, loading } = appContext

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
      ...item,
      title: formatMessage({ id: item.titleId }),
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
    }
  })

  return (
    <div>
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <TableContainer>
            <Table
              bordered
              size="small"
              scroll={{ y: '45vh', x: '100%' }}
              columns={columns}
              dataSource={filteredData}
              rowKey="EquipamentoID"
              loading={loading}
            />
          </TableContainer>
        </Container>
      </Collapsable>
    </div>
  )
}

export default StatusGPSTable
