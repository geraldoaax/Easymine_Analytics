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
import { Xls } from '../Export/Xls'
import { Collapsable } from '@/components/Collapsable'
import { Toolbar } from './components/Toolbar'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'
import { EmptyData } from './components/EmptyData'
import { LoadingInfo } from './components/LoadingInfo'
import moment from 'moment'
import { MinusCircleOutlined, PlusCircleOutlined } from '@ant-design/icons'
import { SubTable } from './components/SubTable'
import '@/../css/TableCell.css'
import Historic from '@/components/Historic'
import { isOutRange } from './Utils'

const { Text } = Typography

export const Data = () => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')
  const { filteredData: data, loading } = useContext(ReportContext)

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
      'data-test-id': item.name,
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
        onCustomRender: (value, record, DefaultComponent) => {
          const outRange = isOutRange(record, item.name)

          return (
            <div
              style={{
                backgroundColor: outRange ? '#cc3838' : undefined,
                color: outRange ? '#fff' : undefined,
              }}
            >
              {DefaultComponent ? DefaultComponent : value}
            </div>
          )
        },
      }),
    }
  })

  if (data.length === 0) {
    return <EmptyData data-test-id="empty-data" />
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
              scroll={{ y: '40vh' }}
              columns={columns}
              dataSource={data}
              pagination={true}
              rowKey={record => record.ID}
              expandable={{
                fixed: true,
                expandedRowRender: record => <SubTable payload={record} />,
                expandIcon: ({ expanded, onExpand, record }) =>
                  expanded ? (
                    <MinusCircleOutlined onClick={e => onExpand(record, e)} />
                  ) : (
                    <PlusCircleOutlined onClick={e => onExpand(record, e)} />
                  ),
              }}
            />
          </TableContainer>
        </Container>
      </Collapsable>
    </div>
  )
}
