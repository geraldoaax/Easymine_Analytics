import { notification } from 'antd'
import { useSelector } from 'dva'
import _ from 'lodash'
import moment from 'moment'
import { createContext, useEffect, useState } from 'react'
import { fetch } from '../services/api'

// #region create context
export const ReportContext = createContext({
  setTabValue: () => {},
})
// #endregion

// #region provider
const ReportProvider = ({ children }) => {
  // #region const
  const [data, setData] = useState([])
  const [startDate, setDateStart] = useState(null)
  const [endDate, setDateEnd] = useState(null)
  const [currentOperation, setCurrentOperation] = useState(0)
  const [executeGet, setExecuteGet] = useState(false)
  const [visibleFilters, SetVisibleFilters] = useState(true)

  const [currentPage, setCurrentPage] = useState(0)
  const perPage = 999999999999999
  const [totalAll, setTotalAll] = useState(10)
  const [dataProcess, setDataProcess] = useState([])
  const [progressPercent, setProgressPercent] = useState(0)
  const [totalPageCal, setTotalPageCal] = useState(2)
  const [repeatExec, setRepeatExec] = useState(false)
  const [autoExec, setAutoExec] = useState(false)
  const [showPrint, setShownPrint] = useState(false)
  const [showExcel, setShownExcel] = useState(false)
  const [tabValue, setTabValue] = useState(1)

  const [loading, setLoading] = useState(false)
  const [clearFilter, setClearFilter] = useState(false)

  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  const UpdateTotalAll = async data => {
    setTotalAll(data)
  }

  const UpdateTotalPageCal = async data => {
    setTotalPageCal(data)
  }

  const UpdateProgressPercent = async data => {

    if (data) {
      let currentTotal
      if (data < 10) {
        currentTotal = 10
      }
      else{
        currentTotal = parseFloat(data)
      }
      const media = ((currentTotal / totalAll) * 100).toFixed(0)
      if (!_.isNaN(media) || media <= 100) {
        setProgressPercent(media)
      }
    } else {
      setProgressPercent(0)
    }
  }

  const UpdateDataProcess = async data => {
    await UpdateProgressPercent(data.length)
    setDataProcess(data)
  }

  const UpdateCurrentPage = async data => {
    setCurrentPage(data)
  }

  const UpdateExecuteGet = async data => {
    setExecuteGet(data)
  }

  const UpdateRepeatExec = async data => {
    setRepeatExec(data)
  }

  const UpdateData = async data => {
    setData(data)
  }

  const UpdateAutoExec = async () => {
    setAutoExec(!autoExec)
  }

  const resetConst = async () => {
    await UpdateCurrentPage(0)
    await UpdateTotalAll(10)
    await UpdateProgressPercent(0)
    await UpdateData([])
    await UpdateDataProcess([])
  }

  const fetchData = async () => {

    let merge = []

    if (moment(startDate).isValid() && moment(endDate).isValid()) {
      setLoading(true)
      const datafetch = await fetch({
        startDate: moment(startDate).format('YYYYMMDD HH:mm:ss'),
        endDate: moment(endDate).format('YYYYMMDD HH:mm:ss'),
        currentoperation: currentOperation,
        })


      if (!_.isEmpty(datafetch)) {
        const formatDate = 'YYYYMMDD HH:mm:ss'

        try {
          const newData = datafetch.map(item => ({
            ...item,
            startDate: moment.utc(item.DataInicio).format(formatDate),
            endDate: moment.utc(item.DataFim).format(formatDate),
          }))

          merge = newData
        } catch (error) {
          console.log(error, 'error')
        }
      }
    } else {
      setExecuteGet(false)
    }
    setLoading(false)
    return merge
  }

  const FirstGetData = async () => {
    let result = await fetchData()


    result.forEach(item => {
      // Validar todos os campos
      item['Data Hora Início'] = item['Data Hora Início']
      ? moment.utc(item['Data Hora Início']).format('DD/MM/YYYY HH:mm:ss')
      : '-'
    delete Object.assign(item, {
      ['DataHoraInício']: item['Data Hora Início'],
    })['Data Hora Início']

    item['Data Hora Fim'] = item['Data Hora Fim']
      ? moment.utc(item['Data Hora Fim']).format('DD/MM/YYYY HH:mm:ss')
      : '-'
    delete Object.assign(item, {
      ['DataHoraFim']: item['Data Hora Fim'],
    })['Data Hora Fim']

    item['Hora total'] = item['Hora total'] || '-'
      delete Object.assign(item, {
        ['Horatotal']: item['Hora total'],
      })['Hora total']

      item['Hora Decimal'] = item['Hora Decimal'] || '-'
      delete Object.assign(item, {
        ['HoraDecimal']: item['Hora Decimal'],
      })['Hora Decimal']

      item['Usuário Responsável'] = item['Usuário Responsável'] || '-'
      delete Object.assign(item, {
        ['UsuárioResponsável']: item['Usuário Responsável'],
      })['Usuário Responsável']

      item['Usuário Observação'] = item['Usuário Observação'] || '-'
      delete Object.assign(item, {
        ['UsuárioObservação']: item['Usuário Observação'],
      })['Usuário Observação']

      if (item['Frente'] === '' || item['Frente'] === null ) {
        item['Frente'] = '-'
      }

      }
    )

    if (_.isEmpty(result) === false) {
      // const total = _.get(_.first(result), 'TotalItens')
      const total = result.length
      const newtotalPageCal = Math.ceil(total / perPage)
      await UpdateTotalAll(10)
      await UpdateTotalPageCal(newtotalPageCal)
      await UpdateDataProcess(result)
      await UpdateCurrentPage(1)
      await UpdateExecuteGet(false)
    } else {
      // setLoading(false)
       // await UpdateExecuteGet(false)
      openNotificationWithIcon('error', 'Nenhum dado encontrado')

    }
  }

  useEffect(() => {
    if (executeGet === true) {
      FirstGetData()
    }
  }, [executeGet])

  useEffect(() => {
    if (dataProcess.length > 0 && currentPage > 0) {
      FirstGetData()
    } else if (currentPage === 0 && autoExec === true) {
      FirstGetData()
    }
    if (currentPage >= totalPageCal) {
      UpdateData(dataProcess)
      setProgressPercent(100)
      UpdateRepeatExec(false)
    }
  }, [currentPage])

  return (
    <ReportContext.Provider
      value={{
        data,
        setData,
        startDate,
        setDateStart,
        endDate,
        setDateEnd,
        currentOperation,
        setCurrentOperation,
        visibleFilters,
        SetVisibleFilters,
        executeGet,
        setExecuteGet,
        dataProcess,
        totalAll,
        progressPercent,
        resetConst,
        repeatExec,
        totalPageCal,
        currentPage,
        FirstGetData,
        UpdateRepeatExec,
        UpdateData,
        UpdateExecuteGet,
        UpdateAutoExec,
        autoExec,
        showPrint,
        setShownPrint,
        showExcel,
        setShownExcel,
        setProgressPercent,
        setDataProcess,
        tabValue,
        setTabValue,
        loading,
        setLoading,
        clearFilter,
        setClearFilter,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
// #region

// #region export do Provider
export default ReportProvider
// #region
