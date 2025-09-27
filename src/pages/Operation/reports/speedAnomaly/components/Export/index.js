import { Typography } from 'antd'
import ExportJsonExcel from 'js-export-excel'
import { useContext, useEffect, useState } from 'react'

import _ from 'lodash'
// #endregion

// #region import do Context-Provider
import { ReportContext } from '@/pages/Operation/reports/speedAnomaly/components/contexts/ReportContext'
// #endregion

const DownloadExcel = props => {
  const { Text } = Typography

  const [data, setData] = useState([])

  // #region  ContextApi
  const appcontext = useContext(ReportContext)
  // #endregion

  appcontext.setShownExcel(false)

  useEffect(() => {
    if (!_.isEmpty(appcontext.data)) {
      setData(appcontext.data)
    }
  }, [appcontext.data])

  const option = {}
  const dataTable = []
  if (appcontext.data) {
    for (const i in appcontext.data) {
      const obj = {
        Area: appcontext.data[i].Area,
        Clima: appcontext.data[i].Clima,
        Nome: appcontext.data[i].Nome,
        Equipamento: appcontext.data[i].Equipamento,
        Hora: appcontext.data[i].Data,
        Turno: appcontext.data[i].Turno,
        VelocidadeMin: appcontext.data[i].VelocidadeMin,
        Velocidade: appcontext.data[i].Velocidade,
        VelocidadeMax: appcontext.data[i].VelocidadeMax,
      }
      dataTable.push(obj)
    }
  }
  option.fileName = 'Anomalia de velocidade'
  option.datas = [
    {
      sheetData: dataTable,
      sheetName: 'sheet',
      sheetFilter: [
        'Area',
        'Clima',
        'Nome',
        'Equipamento',
        'Hora',
        'Turno',
        'VelocidadeMin',
        'Velocidade',
        'VelocidadeMax',
      ],
      sheetHeader: [
        'Area',
        'Clima',
        'Nome',
        'Equipamento',
        'Hora',
        'Turno',
        'VelocidadeMin',
        'Velocidade',
        'VelocidadeMax',
      ],
    },
  ]

  const toExcel = new ExportJsonExcel(option)
  //toExcel.saveExcel()

  if (appcontext.data.length === 0) return <>{console.log('data vazia')}</>
  return <>{toExcel.saveExcel()}</>
}

export default DownloadExcel
