import { formatMessage } from 'umi'
import ExportJsonExcel from 'js-export-excel'
import moment from 'moment'
import { useContext, useEffect, useState } from 'react'

import _ from 'lodash'
// #endregion

// #region import do Context-Provider
import { ReportContext } from '@/pages/Operation/reports/operations/components/contexts/ReportContext'
// #endregion

const DownloadExcel = props => {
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
    appcontext.data.map(item => {
      const obj = {
        Tag: item.Tag,
        Frota: item.Frota,
        Frente: item.Frente,
        'Data Hora Início': item['DataHoraInício'],
        'Data Hora Fim': item['DataHoraFim'],
        'Hora total': item['Horatotal'],
        'Hora Decimal': item['HoraDecimal'],
        'Usuário Responsável': item['UsuárioResponsável'],
        'Usuário Observação': item['UsuárioObservação'],
         Observação: item.Observação

      }
      dataTable.push(obj)
    })
  }
  (option.fileName = `${formatMessage({
    id: 'reportOperations.title',
  })}`),
  option.datas = [
    {
      sheetData: dataTable,
      sheetName: 'sheet',
      sheetFilter: [
        'Tag',
        'Frota',
        'Frente',
        'Data Hora Início',
        'Data Hora Fim',
        'Hora total',
        'Hora Decimal',
        'Usuário Responsável',
        'Usuário Observação',
        'Observação',
      ],
      sheetHeader: [
        `${formatMessage({
          id: 'reportOperations.columTable.Tag',
        })}`,
        `${formatMessage({
          id: 'reportOperations.columTable.Frota',
        })}`,
        `${formatMessage({
          id: 'reportOperations.columTable.Frente',
        })}`,
        `${formatMessage({
          id: 'reportOperations.columTable.DataHoraInício',
        })}`,
        `${formatMessage({
          id: 'reportOperations.columTable.DataHoraFim',
        })}`,
        `${formatMessage({
          id: 'reportOperations.columTable.Horatotal',
        })}`,
        `${formatMessage({
          id: 'reportOperations.columTable.HoraDecimal',
        })}`,
        `${formatMessage({
          id: 'reportOperations.columTable.UsuárioResponsável',
        })}`,
        `${formatMessage({
          id: 'reportOperations.columTable.UsuárioObservação',
        })}`,
        `${formatMessage({
          id: 'reportOperations.columTable.Observação',
        })}`,
    ],
    },
  ]

  const toExcel = new ExportJsonExcel(option)
  // toExcel.saveExcel()

  if (appcontext.data.length === 0) return <>{console.log('data vazia')}</>
  return <>{toExcel.saveExcel()}</>
}

export default DownloadExcel
