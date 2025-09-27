import { Table, Popover, Checkbox, Button } from 'antd'
import { ResetButton } from '@/components/ResetButton'
import { useState, useContext, useEffect } from 'react'
import { ReportContext } from '../Context/ReportContext'
import { ActivityEditorContext } from '@/pages/Operation/reports/Incontingency/Context/ActivityEditorContext'

import {
  FilterText,
  Footer,
  InputAsText,
  getColumnSearchProps,
} from '@/utils/report/tableUtils'
import { tabColumns } from '../Settings/TabColumns'
import { formatMessage } from 'umi'

import { Collapsable } from '@/components/Collapsable'
import { Toolbar } from './components/Toolbar'
import { Container } from './components/Container'
import { TableContainer } from './components/TableContainer'
import { EmptyData } from './components/EmptyData'
import { LoadingInfo } from './components/LoadingInfo'
import {
  EditOutlined,
  GlobalOutlined,
  SearchOutlined,
  NodeIndexOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons'
import { ListHoverEdit } from './components/ListHoverEdit'
import { ListHoverID } from './components/ListHoverID'
import styles from './index.less'
import '@/../css/Tables.css'
import { CheckboxValidation } from './components/CheckboxValidation'

import { OptionButton } from '@/components/SearchButton'
import { VALICAO_STATUS } from '../Settings/Constants'

import { usePersistState } from '@/Hooks/usePersistState'
import { getParameter } from '../Services/api'
import { parameter2Bool } from '@/utils/utils'

export const Data = () => {
  const [searchText, setSearchText] = useState('')
  const [searchedColumn, setSearchedColumn] = useState('')

  const [visualizacaoDinamica, setvisualizacaoDinamica] = usePersistState(
    'visualizacao dinamica',
    false
  )

  const {
    filteredData: data,
    loading,
    openMap,
    openControlContigencyDMT,
    UpdateFullData,
    setSelectedRowKeys,
    setSelectedControleHoraIDs,
    selectedRowKeys,
    handleClearRowSelection,
    openModalOptions,
  } = useContext(ReportContext)
  const {
    updateVisibleModalActivityEditor,
    updateVisibleModalActivityEditorGrouping,
  } = useContext(ActivityEditorContext)

  useEffect(() => {
    const getParam = async () => {
      const result = await getParameter({ ParametroID: 107 })
      setvisualizacaoDinamica(parameter2Bool(result?.Valor, false))
    }

    getParam().catch(console.log)
  })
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
        onCustomRender: (value, record, DefaultComponent) => {
          if (item.name === 'CicloID') {
            return (
              <div style={{ cursor: 'pointer' }}>
                <Popover
                  title={`${formatMessage({
                    id: 'incontingency.hover.id',
                  })} ${record.CentroDeCusto || ''}`}
                  content={<ListHoverID data={record} />}
                  placement="top"
                  trigger="hover"
                >
                  <div>{DefaultComponent ? DefaultComponent : value}</div>
                </Popover>
              </div>
            )
          }

          return <div>{DefaultComponent ? DefaultComponent : value}</div>
        },
      }),
    }
  })

  const updateValidation = ({
    CicloID,
    CicloValidacaoID,
    CicloValidacaoStatusID,
    Status,
    Observacao,
  }) => {
    UpdateFullData(prevFullData => {
      return prevFullData.map(item => {
        if (item.CicloID === CicloID) {
          return {
            ...item,
            CicloValidacaoID,
            CicloValidacaoStatusID,
            Observacao,
            CicloValidacaoStatus: Status,
          }
        }
        return item
      })
    })
  }

  const columns = [
    {
      'data-test-id': 'CicloValidacaoID',
      width: 50,
      key: 'CicloValidacaoID',
      dataIndex: 'CicloValidacaoID',
      align: 'center',
      fixed: 'left',
      // title: formatMessage({ id: 'field.id' }),
      render: (text, record) => {
        const isCarga = _.get(record, 'ValorTipo') === 'CARGA'

        return (
          <div
            style={{
              cursor: 'pointer',
              borderRadius: '50%',
              backgroundColor:
                record.viagem_incontinente_boolean || isCarga
                  ? '#2C2E41'
                  : '#6d4d07',
              border: '1px solid #2C2E41',
              width: '28px',
              height: '28px',
            }}
          >
            {isCarga ? (
              <CheckboxValidation
                id={record.CicloID}
                checked={isCarga}
                disabled={isCarga}
              />
            ) : (
              <CheckboxValidation
                id={record.CicloID}
                checked={_.get(record, 'CicloValidacaoStatusID') === -2}
                onShouldUpdate={item => updateValidation(item)}
                disable={false}
              />
            )}
          </div>
        )
      },
    },
    ..._columns,
    {
      key: 'CicloID' + 'CicloDetalhadoCompletoID',
      fixed: 'right',
      width: 40,
      align: 'center',
      render: (text, record) => {
        const isContigent =
          _.get(record, 'DistanciaContigenciada_boolean') === 1
        return isContigent ? (
          <span>
            <NodeIndexOutlined
              onClick={() => openControlContigencyDMT(record)}
            />
          </span>
        ) : (
          <div></div>
        )
      },
    },
    {
      key: 'CicloID' + 'CicloDetalhadoCompletoID',
      fixed: 'right',
      width: 30,
      align: 'center',
      render: (text, record) => {
        const isCarga = _.get(record, 'ValorTipo') === 'CARGA'
        return isCarga ? (
          <div></div>
        ) : (
          <span>
            <GlobalOutlined onClick={() => openMap(record)} disable={isCarga} />
          </span>
        )
      },
    },
    {
      key: 'CicloID-info',
      fixed: 'right',
      width: 30,
      align: 'center',
      render: (text, record) => (
        <div>
          <Popover
            title={
              <div className={styles.titleHoverEdit}>
                <div>Cod.: {record.CicloID}</div>
                <div>
                  {formatMessage({ id: 'field.operator' })}: {record.Operador}
                </div>
              </div>
            }
            content={<ListHoverEdit data={record.Ocorrencias} />}
            placement="topLeft"
            trigger="hover"
          >
            <div>
              <UnorderedListOutlined />
            </div>
          </Popover>
        </div>
      ),
    },
    {
      key: 'CicloID',
      fixed: 'right',
      width: 110,
      align: 'center',
      render: (text, record) => (
        <div>
          {!record?.CicloFechado ? (
            <a
            style={{
              color: record?.viagem_incontinente_boolean
                ? '#48f8f8'
                : '#48f8f8',
            }}
            data-test-id="button-edit"
            onClick={() => {
              if (visualizacaoDinamica) {
                updateVisibleModalActivityEditorGrouping(record)
              } else {
                updateVisibleModalActivityEditor(record)
              }
            }}
          >
            {formatMessage({ id: 'component.tagSelect.Edit' })} <EditOutlined />
          </a>
          ) : (
            <div></div>
          )
        }
        </div>
      ),
    },
  ]

  const rowSelection = {
    selectedRowKeys,
    onChange: (selectedRowKeys, selectedRows) => {

      const filteredRows = selectedRows.filter(row => row.CicloFechado !== 1);
    
      const controleHoraIDs = filteredRows.map(row => row.ControleHoraIDBascula);
      const cicloIDs = filteredRows.map(row => row.CicloID);

      setSelectedControleHoraIDs(controleHoraIDs)
      setSelectedRowKeys(cicloIDs)
    },
  }

  if (data.length === 0) {
    return <EmptyData data-test-id="empty-data" />
  }

  return (
    <div>
      <LoadingInfo loading={loading} />
      <Collapsable titleId={'collapse.data'} open>
        <Container>
          <Toolbar>
            <ResetButton onClick={handleClearRowSelection} disabled={loading} />
            {selectedRowKeys.length > 0 && (
              <OptionButton onClick={openModalOptions} />
            )}
          </Toolbar>

          <TableContainer>
            <Table
              bordered
              size="small"
              scroll={{ x: 668, y: 668 }}
              columns={columns}
              dataSource={data}
              pagination={true}
              rowSelection={{
                type: 'checkbox',
                ...rowSelection,
              }}
              rowClassName={(record, index) => {
                const isSelected = selectedRowKeys.includes(record.CicloID)
                const isCarga = record?.ValorTipo === 'CARGA'

                const isIncontigencia = !record?.viagem_incontinente_boolean
                if (isSelected) {
                  if (isCarga) {
                    return 'selected-row carga-row'
                  }
                  return 'selected-row'
                }
                if (isIncontigencia) {
                  if (isCarga) {
                    return 'carga-row'
                  }
                  return 'table-row-warning'
                } else {
                  if (isCarga) {
                    return 'carga-row'
                  }
                }
              }}
            />
          </TableContainer>
        </Container>
      </Collapsable>
    </div>
  )
}
