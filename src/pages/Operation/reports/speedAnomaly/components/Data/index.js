import { ReportContext } from '@/pages/Operation/reports/speedAnomaly/components/contexts/ReportContext'
import { Collapse, Row, Table, Typography } from 'antd'
import ExportJsonExcel from 'js-export-excel'
import moment from 'moment'
import { memo, useContext, useEffect, useState } from 'react'
import styles from './index.less'

const { Text } = Typography

const { Panel } = Collapse

function Data(props) {
  const [data, setData] = useState([])

  const { tabValue } = props

  // #region  ContextApi
  const appcontext = useContext(ReportContext)
  // #endregion

  function downloadExcel() {
    const option = {}
    const dataTable = []
    if (data) {
      for (const i in data) {
        const obj = {
          Area: data[i].Area,
          Clima: data[i].Clima,
          Equipamento: data[i].Equipamento,
          Nome: data[i].Nome,
          Hora: data[i].HoraFormatada,
          Turno: data[i].Turno,
          Velocidade: data[i].Velocidade,
          VelocidadeMin: data[i].VelocidadeMin,
          VelocidadeMax: data[i].VelocidadeMax,
        }
        dataTable.push(obj)
      }
    }
    option.fileName = 'Tachograph virtual'
    option.datas = [
      {
        sheetData: dataTable,
        sheetName: 'sheet',
        sheetFilter: [
          'Area',
          'Clima',
          'Equipamento',
          'Nome',
          'Hora',
          'Turno',
          'Velocidade',
          'VelocidadeMin',
          'VelocidadeMax',
        ],
        sheetHeader: [
          'Area',
          'Clima',
          'Equipamento',
          'Nome',
          'Hora',
          'Turno',
          'Velocidade',
          'VelocidadeMin',
          'VelocidadeMax',
        ],
      },
    ]

    const toExcel = new ExportJsonExcel(option)
    toExcel.saveExcel()
  }

  function onShowData(record) {
    appcontext.GetInfraction(record)
  }

  useEffect(() => {
    appcontext.data.forEach(data => {
      if (data?.Hora)
        data.HoraFormatada = moment(data.Hora)
          .add(3, 'hours')
          .format('DD/MM/yyyy HH:mm:ss')
    })
    setData(appcontext.data)
  }, [appcontext.data])

  const columns =
    tabValue == 1
      ? [
          {
            fixed: 'left',
            width: 200,
            title: 'Area',
            dataIndex: 'Area',
            align: 'left',
          },
          {
            fixed: 'left',
            width: 80,
            title: 'Clima',
            dataIndex: 'Clima',
            align: 'center',
          },
          {
            fixed: 'left',
            width: 250,
            title: 'Nome',
            dataIndex: 'Nome',
            align: 'left',
          },
          {
            width: 80,
            title: 'Tag',
            dataIndex: 'Equipamento',
            align: 'left',
          },
          { width: 250, title: 'Hora', dataIndex: 'Data', align: 'center' },
          { width: 170, title: 'Turno', dataIndex: 'Turno', align: 'center' },
          {
            width: 120,
            title: 'Velocidade',
            dataIndex: 'Velocidade',
            align: 'center',
          },
          {
            width: 120,
            title: 'Velocidade Mínima Permitida',
            dataIndex: 'VelocidadeMin',
            align: 'center',
          },

          {
            width: 120,
            title: 'Velocidade Máxima Permitida',
            dataIndex: 'VelocidadeMax',
            align: 'center',
          },
        ]
      : [
          {
            fixed: 'left',
            width: 200,
            title: 'Area',
            dataIndex: 'Area',
            align: 'left',
          },
          {
            fixed: 'left',
            width: 80,
            title: 'Clima',
            dataIndex: 'Clima',
            align: 'center',
          },
          {
            fixed: 'left',
            width: 250,
            title: 'Nome',
            dataIndex: 'Nome',
            align: 'left',
          },
          {
            width: 80,
            title: 'Tag',
            dataIndex: 'Equipamento',
            align: 'left',
          },
          { width: 250, title: 'Hora', dataIndex: 'Data', align: 'center' },
          { width: 170, title: 'Turno', dataIndex: 'Turno', align: 'center' },
          {
            width: 120,
            title: 'Velocidade',
            dataIndex: 'Velocidade',
            align: 'center',
          },
          {
            width: 120,
            title: 'Velocidade Mínima Permitida',
            dataIndex: 'VelocidadeMin',
            align: 'center',
          },

          {
            width: 120,
            title: 'Velocidade Máxima Permitida',
            dataIndex: 'VelocidadeMax',
            align: 'center',
          },
        ]

  if (data.length === 0)
    return (
      <div className={styles.Margin}>
        <Row className={styles.Collapse}>
          <Collapse ghost={['true']} defaultActiveKey={['Data']}>
            <Panel
              header={
                <Typography style={{ fontSize: 14, color: '#909090' }}>
                  Dados
                </Typography>
              }
              key="Data"
            >
              <Table
                onRow={(record, rowIndex) => {
                  return {
                    onClick: event => {
                      onShowMap(record)
                    }, // click row
                    // onDoubleClick: event => {}, // double click row
                    // onContextMenu: event => {}, // right button click row
                    // onMouseEnter: event => {}, // mouse enter row
                    // onMouseLeave: event => {}, // mouse leave row
                  }
                }}
                font-size={6}
                bordered
                size="small"
                scroll={{ y: '40vh' }}
                columns={columns}
                dataSource={null}
                pagination={{ current: 1, total: 50 }}
              />
            </Panel>
          </Collapse>
        </Row>
      </div>
    )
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
          >
            <Table
              onRow={(record, rowIndex) => {
                return {
                  onClick: event => {
                    onShowData(record)
                  }, // click row
                  // onDoubleClick: event => {}, // double click row
                  // onContextMenu: event => {}, // right button click row
                  // onMouseEnter: event => {}, // mouse enter row
                  // onMouseLeave: event => {}, // mouse leave row
                }
              }}
              font-size={6}
              bordered
              size="small"
              scroll={{ y: '40vh' }}
              columns={columns}
              dataSource={data}
              pagination={{ defaultCurrent: 1, total: data.length }}
            />
          </Panel>
        </Collapse>
      </Row>
    </div>
  )
}

export default memo(Data)
