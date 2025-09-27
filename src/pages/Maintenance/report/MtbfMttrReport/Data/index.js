import {
  Row,
  Col,
  PageHeader,
  Tabs,
  Card,
  Table,
  Collapse,
  Typography,
  Spin,
} from 'antd'
import { memo, useState, useEffect, useContext } from 'react'
import { ReportContext } from '../Context/ReportContext'
import { getColumnSearchProps } from '@/utils/report/tableUtils'
import { tabColumns } from '../Settings/TabColumns'
import { formatMessage } from 'umi'

import { Pdf } from '../Export/Pdf'
import { Xls } from '@/components/GlobalHeader/ReportExportAlert/components/Xls'
import { Collapsable } from '@/components/Collapsable'
import { Toolbar } from './components/Toolbar'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'
import { EmptyData } from './components/EmptyData'
import { LoadingInfo } from './components/LoadingInfo'
import moment from 'moment'
import { useSelector } from 'dva'

export const Data = () => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')
  const { filteredData: data, loading, imperativeFiltersValues } = useContext(
    ReportContext
  )
  const currentUser = useSelector(state => state.user.currentUser)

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
    }
  })

  if (data.length === 0) {
    return <EmptyData />
  }

  return (
    <div>
      <LoadingInfo loading={loading} />
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <Toolbar>
            <Pdf />
            <Xls
              description={formatMessage({
                id: 'report.title.export.mtbfMttrReport',
              })}
              type={'MTTR-MTBF'}
              parameters={{
                ...imperativeFiltersValues,
                userID: currentUser.UsuarioID,
                sectorID: currentUser.UsuarioSetorID,
              }}
              loading={loading}
              disabled={loading}
            />
          </Toolbar>
          <TableContainer>
            <Table
              bordered
              size="small"
              scroll={{ y: '40vh' }}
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
