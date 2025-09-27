import React, { useMemo, useState } from 'react'
import { Button, Table } from 'antd'
import { tabColumns, tabColumnsMap } from '../Settings/TabColumns'
import { formatMessage } from 'umi'
import { EmptyData } from '../EmptyData'
import { getColumnSearchProps } from '@/utils/report/tableUtils'
import { DownloadButton } from '../DownloadButton'
import { ErrorButton } from '../ErrorButton'
import { ScheduleButton } from '../ScheduleButton'
import { DeleteButton } from '../DeleteButton'

export const ReportTable = ({ data: externalData, onDelete }) => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')

  const data = useMemo(() => {
    return externalData?.map(tabColumnsMap)
  }, [externalData])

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

  const _columns = tabColumns.map(item => {
    return {
      'data-test-id': item.name,
      width: 190,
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
      title: formatMessage({ id: 'field.download' }),
      key: 'actions-download',
      width: 75,
      align: 'center',

      render: (text, { Url, Erro }) => {
        if (Erro)
          return (
            <div>
              <ErrorButton message={Erro} />
            </div>
          )

        return (
          <div>{Url ? <DownloadButton url={Url} /> : <ScheduleButton />}</div>
        )
      },
    },
    {
      title: formatMessage({ id: 'field.delete' }),
      key: 'actions-delete',
      width: 75,
      align: 'center',

      render: (text, { ControleExportacaoRelatorioID: id }) => {
        return (
          <div>
            <DeleteButton onClick={() => onDelete && onDelete(id)} />
          </div>
        )
      },
    },
  ]

  if (data?.length === 0) {
    return <EmptyData data-test-id="empty-data" />
  }

  return (
    <Table
      bordered
      size="small"
      scroll={{ x: 668, y: '40vh' }}
      columns={columns}
      dataSource={_.cloneDeep(data)}
      pagination={true}
    />
  )
}
