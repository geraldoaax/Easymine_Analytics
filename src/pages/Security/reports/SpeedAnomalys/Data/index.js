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
import { LookMapButton } from './components/LookMapButton'
import moment from 'moment'

export const Data = () => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')
  const {
    filteredData: data,
    loading,
    showLookMap,
    setRecord,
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

  const handleLookMap = data => {
    setRecord(data)
    showLookMap()
  }

  const _columns = tabColumns.map(item => {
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

  const columns = [
    ..._columns,

    {
      titleId: 'title.speedAnomalys.lookMap',
      key: 'actionLookMap',
      fixed: 'right',
      width: 120,
      align: 'center',
      render: (text, record) => {
        return <LookMapButton record={record} onClick={handleLookMap} />
      },
    },
  ]

  if (data.length === 0) {
    return <EmptyData />
  }

  return (
    <div>
      <LoadingInfo loading={loading} />
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <Toolbar>
            {/* <Pdf /> */}
            <Xls
              description={formatMessage({
                id: 'report.title.export.speedAnomaly',
              })}
              type={'SpeedAnomaly'}
              parameters={imperativeFiltersValues}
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
