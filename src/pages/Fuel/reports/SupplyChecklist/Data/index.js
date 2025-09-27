import { Table } from 'antd'
import { useState, useContext } from 'react'
import { ReportContext } from '../Context/ReportContext'
import { getColumnSearchProps } from '@/utils/report/tableUtils'
import { tabColumns } from '../Settings/TabColumns'
import { formatMessage } from 'umi'

import { Pdf } from '../Export/Pdf'
import { Xls } from '../Export/Xls'
import { Collapsable } from '@/components/Collapsable'
import { Toolbar } from './components/Toolbar'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'
import { EmptyData } from './components/EmptyData'
import { LoadingInfo } from './components/LoadingInfo'

export const Data = () => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')
  const { fullData: data, loading, showLookMap, setRecord } = useContext(
    ReportContext
  )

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

  const handleLookMap = data => {
    setRecord(data)
    showLookMap()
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
        handleLookMap,
      }),
    }
  })

  if (!data || data.length === 0) {
    return <EmptyData />
  }

  return (
    <div>
      <LoadingInfo loading={loading} />
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <Toolbar>
            {/* <Pdf /> */}
            <Xls />
          </Toolbar>
          <TableContainer>
            <Table
              bordered
              size="small"
              scroll={{ y: 668 }}
              columns={columns}
              dataSource={data}
              pagination={true}
            />
          </TableContainer>
        </Container>
      </Collapsable>
    </div>
  )
}
