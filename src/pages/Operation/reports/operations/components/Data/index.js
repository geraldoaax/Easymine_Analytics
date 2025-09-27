// #region import do react, antd, dva e umi
import {
  Space,
  Divider,
  Button,
  notification,
  Input,
  Empty,
  Collapse,
  Row,
  DatePicker,
  Table,
  Checkbox,
  Typography,
} from 'antd'
import { formatMessage } from 'umi'
import Highlighter from 'react-highlight-words'
import moment from 'moment'
import { memo, useContext, useEffect, useState } from 'react'
import {
  EditOutlined,
  FormOutlined,
  HistoryOutlined,
  MinusCircleOutlined,
  SearchOutlined,
} from '@ant-design/icons'
// #endregion
// #region import do Context-Provider
import { ReportContext } from '@/pages/Operation/reports/operations/components/contexts/ReportContext'
// #endregion
import styles from './index.less'

const { Panel } = Collapse

function Data() {
  const [dataFilter, setDataFilter] = useState([])

  const [data, setData] = useState([])

  const { tabValue } = 1
  // #region  ContextApi
  const appcontext = useContext(ReportContext)
  const [loading, setLoading] = useState(false)

  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')

  const [filteredInfo, setFilteredInfo] = useState({})
  const [sortedInfo, setSortedInfo] = useState({})

  const openNotificationWithIcon = (
    Brand,
    returnMenssage,
    returnDescription
  ) => {
    notification[Brand]({
      message: returnMenssage,
      description: returnDescription,
    })
  }
  // #endregion
  useEffect(() => {
    loadData(appcontext.data)
  }, [appcontext.data])

  useEffect(() => {
    if (appcontext.clearFilter) {
      clearAll()
    }
  }, [appcontext.clearFilter])

  const getColumnSearchProps = (dataIndex, openInput, title) => ({
    filterDropdown: ({
      setSelectedKeys,
      selectedKeys,
      confirm,
      clearFilters,
    }) => (
      <div style={{ padding: 8 }}>
        {openInput === 1 ? (
          <Input
            placeholder={`${formatMessage({
              id: 'button.search.placeholder',
            })} ${title}`}
            value={selectedKeys[0]}
            onChange={e => {
              setSelectedKeys(e.target.value ? [e.target.value] : [])
            }}
            onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
            style={{ marginBottom: 8, display: 'block' }}
          />
        ) : (
          <DatePicker
            value={selectedKeys[0] ? moment(selectedKeys[0], 'DD/MM/YYYY') : ''}
            onChange={(e, data) => {
              setSelectedKeys(data ? [data] : [])
            }}
            format={'DD/MM/YYYY'}
            onPressEnter={() => {
              handleSearch(selectedKeys, confirm, dataIndex)
            }}
            style={{ marginBottom: 8, display: 'block' }}
          />
        )}

        <Space>
          <Button
            type="primary"
            onClick={() => {
              handleSearch(selectedKeys, confirm, dataIndex)
            }}
            icon={<SearchOutlined />}
            size="small"
            style={{ width: 90 }}
          >
            Buscar
          </Button>
          <Button
            onClick={() => handleReset(clearFilters, confirm)}
            size="small"
            style={{ width: 90 }}
          >
            Limpar
          </Button>
        </Space>
      </div>
    ),
    filterIcon: filtered => (
      <SearchOutlined style={{ color: filtered ? '#44d1dd' : undefined }} />
    ),
    onFilter: (value, record) =>
      record[dataIndex]
        ? record[dataIndex]
            .toString()
            .toLowerCase()
            .includes(value.toLowerCase())
        : '',
    onFilterDropdownVisibleChange: visible => {
      if (visible) {
      }
    },
    render: text =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{ backgroundColor: '#87d068', padding: 0 }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ''}
        />
      ) : (
        text
      ),
  })
  //#endregionProps
  const columns = [
    {
      title: formatMessage({
        id: 'reportOperations.columTable.Tag',
      }),
      dataIndex: 'Tag',
      key: 'Tag',
      ...getColumnSearchProps(
        'Tag',
        1,
        formatMessage({
          id: 'reportOperations.columTable.Tag',
        })
      ),
      filteredValue: filteredInfo.Tag || null,
      onFilter: (value, record) => record.Tag.includes(value),
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'reportOperations.columTable.Frota',
      }),
      dataIndex: 'Frota',
      key: 'Frota',
      ...getColumnSearchProps(
        'Frota',
        1,
        formatMessage({
          id: 'reportOperations.columTable.Frota',
        })
      ),
      filteredValue: filteredInfo.Frota || null,
      onFilter: (value, record) => record.Frota.includes(value),
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'reportOperations.columTable.Frente',
      }),
      dataIndex: 'Frente',
      key: 'Frente',
      ...getColumnSearchProps(
        'Frente',
        1,
        formatMessage({
          id: 'reportOperations.columTable.Frente',
        })
      ),
      filteredValue: filteredInfo.Frente || null,
      onFilter: (value, record) => record.Frente.includes(value),
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'reportOperations.columTable.DataHoraInício',
      }),
      dataIndex: 'DataHoraInício',
      key: 'DataHoraInício',
      ...getColumnSearchProps(
        'DataHoraInício',
        2,
        formatMessage({
          id: 'reportOperations.columTable.DataHoraInício',
        })
      ),
      filteredValue: filteredInfo.DataHoraInício || null,
      onFilter: (value, record) => record.DataHoraInício.includes(value),
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'reportOperations.columTable.DataHoraFim',
      }),
      dataIndex: 'DataHoraFim',
      key: 'DataHoraFim',
      ...getColumnSearchProps(
        'DataHoraFim',
        2,
        formatMessage({
          id: 'reportOperations.columTable.DataHoraFim',
        })
      ),
      filteredValue: filteredInfo.DataHoraFim || null,
      //onFilter: (value, record) => record.DataHoraFim.includes(value),
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'reportOperations.columTable.Horatotal',
      }),
      dataIndex: 'Horatotal',
      key: 'Horatotal',
      ...getColumnSearchProps(
        'Horatotal',
        1,
        formatMessage({
          id: 'reportOperations.columTable.Horatotal',
        })
      ),
      filteredValue: filteredInfo.Horatotal || null,
      onFilter: (value, record) => record.Horatotal.includes(value),
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'reportOperations.columTable.HoraDecimal',
      }),
      dataIndex: 'HoraDecimal',
      key: 'HoraDecimal',
      ...getColumnSearchProps(
        'HoraDecimal',
        1,
        formatMessage({
          id: 'reportOperations.columTable.HoraDecimal',
        })
      ),
      filteredValue: filteredInfo.HoraDecimal || null,
      onFilter: (value, record) => record.HoraDecimal.includes(value),
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'reportOperations.columTable.UsuárioResponsável',
      }),
      dataIndex: 'UsuárioResponsável',
      key: 'UsuárioResponsável',
      ...getColumnSearchProps(
        'UsuárioResponsável',
        1,
        formatMessage({
          id: 'reportOperations.columTable.UsuárioResponsável',
        })
      ),
      filteredValue: filteredInfo.UsuárioResponsável || null,
      onFilter: (value, record) => record.UsuárioResponsável.includes(value),
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'reportOperations.columTable.UsuárioObservação',
      }),
      dataIndex: 'UsuárioObservação',
      key: 'UsuárioObservação',
      ...getColumnSearchProps(
        'UsuárioObservação',
        1,
        formatMessage({
          id: 'reportOperations.columTable.UsuárioObservação',
        })
      ),
      filteredValue: filteredInfo.UsuárioObservação || null,
      onFilter: (value, record) => record.UsuárioObservação.includes(value),
      align: 'center',
    },
    {
      title: formatMessage({
        id: 'reportOperations.columTable.Observação',
      }),
      dataIndex: 'Observação',
      key: 'Observação',
      ...getColumnSearchProps(
        'Observação',
        1,
        formatMessage({
          id: 'reportOperations.columTable.Observação',
        })
      ),
      filteredValue: filteredInfo.Observação || null,
      onFilter: (value, record) => record.Observação.includes(value),
      align: 'center',
    },
  ]

  async function loadData(data) {
    setSearchText('')
    setSearchedColumn('')
    let formatedData = data
    setDataFilter(data ? data : null)
  }

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm()
    setSearchText(selectedKeys[0])
    setSearchedColumn(dataIndex)
  }

  const handleReset = (clearFilters, confirm) => {
    clearFilters()
    setSearchText('')
    confirm()
  }

  const clearAll = () => {
    setFilteredInfo({})
    setSortedInfo({})
    appcontext.setClearFilter(false)
  }

  const handleChange = (pagination, filters, sorter) => {
    setFilteredInfo(filters)
    setSortedInfo(sorter)
  }

  return (
    <div className={styles.Margin}>
      <Row className={styles.Collapse}>
        <Collapse ghost={['true']} defaultActiveKey={['Data']}>
          <Panel
            header={
              <Typography style={{ fontSize: 14, color: '#909090' }}>
                Data
              </Typography>
            }
            key="Data"
            style={{
              backgroundColor: '#2c2e41',
              borderRadius: '8px',
              padding: '1rem',
            }}
          >
            <Table
              bordered
              size="small"
              className={styles.main}
              columns={columns}
              dataSource={dataFilter}
              pagination={true}
              onChange={handleChange}
              loading={appcontext.loading}
              scroll={{ x: 1000, y: 600 }}
            />
          </Panel>
        </Collapse>
      </Row>
    </div>
  )
}

export default memo(Data)
