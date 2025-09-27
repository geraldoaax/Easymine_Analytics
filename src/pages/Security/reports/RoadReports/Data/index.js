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

import { Xls } from '@/components/GlobalHeader/ReportExportAlert/components/Xls'
import { Collapsable } from '@/components/Collapsable'
import { Toolbar } from './components/Toolbar'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'
import { EmptyData } from './components/EmptyData'
import { LoadingInfo } from './components/LoadingInfo'
import { GlobalOutlined } from '@ant-design/icons'
import { Global } from '../components/Global'

export const Data = () => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')
  const {
    filteredData: data,
    loading,
    imperativeFiltersValues,
    openMap,
    openMapGlobal,
  } = useContext(ReportContext)

  const handleOpenMapModal = record => {
    openMap(record)
  }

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

  const handleOpenMapGlobalModal = () => {
    openMapGlobal(data)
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
      }),
    }
  })

  const columns = [
    ..._columns,
    {
      key: 'map',
      fixed: 'right',
      width: 30,
      align: 'center',
      render: (text, record) => {
        const isValidLocation = record.latitude && record.longitude

        if (!isValidLocation) return null

        return (
          <span>
            <GlobalOutlined onClick={() => handleOpenMapModal(record)} />
          </span>
        )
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
            <Xls
              description={formatMessage({
                id: 'report.title.export.road.reports',
              })}
              type={'RoadReports'}
              parameters={imperativeFiltersValues}
            />
            <Global onClick={() => handleOpenMapGlobalModal()} />
          </Toolbar>
          <TableContainer>
            <Table
              bordered
              size="small"
              scroll={{ y: '45vh' }}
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