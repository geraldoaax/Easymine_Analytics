import { createContext, useState, useContext, useEffect } from 'react'
import { formatMessage } from 'umi'
import moment from 'moment'

import { useOptionalFilter } from '@/Hooks/useOptionalFilter'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import {
  fetch,
  fetchIndicators,
  getParameterImportPeriod,
  getParameterCostCenterClass,
} from '../Services/api'
import { notification } from 'antd'

export const ReportContext = createContext()
export const useAppContext = () => useContext(ReportContext)

export const ReportProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [indicatorsFullData, setIndicatorsFullData] = useState([])
  const [monthlyFullData, setMonthlyFullData] = useState([])
  const [dailyFullData, setDailyFullData] = useState([])
  const [record, setRecord] = useState(null)
  const [usePeriods, setUsePeriods] = useState(false)
  const [costCenterIDs, setCostCenterIDs] = useState([])
  const [viewTbuTbs, setViewTbuTbs] = useState('TBS')

  const {
    filteredData,
    optionalFilterOptions,
    ResetOptionalFilters,
  } = useOptionalFilter(
    [...monthlyFullData, ...dailyFullData],
    optionalFiltersSettings
  )

  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
    SetImperativeFilters,
  } = useImperativeFilter(imperativeFiltersSettings)

  const [dailyDates, setDailyDate] = useState({
    dailyDateStart: imperativeFiltersValues.dateStart,
    dailyDateEnd: imperativeFiltersValues.dateEnd,
  })

  const loadProductionData = ({ dateStart, dateEnd, tipo }) => {
    return new Promise((resolve, reject) => {
      fetch({
        dataInicio: moment(dateStart).format('YYYYMMDD HH:mm:ss'),
        dataFim: moment(dateEnd).format('YYYYMMDD HH:mm:ss'),
        tipo,
      })
        .then(response => {
          if (!Array.isArray(response)) {
            return reject('Unknown data format')
          }
          return resolve(response)
        })
        .catch(error => {
          console.log(error)
          reject(error)
        })
    })
  }

  const loadIndicatorsData = ({ dateStart, dateEnd }) => {
    return new Promise((resolve, reject) => {
      fetchIndicators({
        dataInicio: moment(dateStart).format('YYYYMMDD HH:mm:ss'),
        dataFim: moment(dateEnd).format('YYYYMMDD HH:mm:ss'),
      })
        .then(response => {
          if (!Array.isArray(response)) {
            return reject('Unknown data format')
          }
          return resolve(response)
        })
        .catch(error => {
          console.log(error)
          reject(error)
        })
    })
  }

  const Search = async () => {
    if (loading) return
    setLoading(true)
    const { dateStart, dateEnd, tbuTbs } = imperativeFiltersValues
    setDailyDate({
      dailyDateStart: dateStart,
      dailyDateEnd: dateEnd,
    })

    try {
      const [data, indicatorsData] = await Promise.all([
        loadProductionData({ dateStart, dateEnd, tipo: tbuTbs }),
        loadIndicatorsData({ dateStart, dateEnd }),
      ])

      setMonthlyFullData(data.map(item => ({ ...item, reportType: 'monthly' })))
      setDailyFullData(data.map(item => ({ ...item, reportType: 'daily' })))
      setIndicatorsFullData(indicatorsData)
    } catch (error) {
      setMonthlyFullData([])
      setDailyFullData([])
      setIndicatorsFullData([])
      console.log(error)
    } finally {
      setViewTbuTbs(tbuTbs || 'TBS')
      setLoading(false)
    }
  }

  const dailySearch = async ({ dateStart, dateEnd }) => {
    setDailyDate({
      dailyDateStart: dateStart,
      dailyDateEnd: dateEnd,
    })
    await loadProductionData({ dateStart, dateEnd, tipo: viewTbuTbs })
      .then(data => {
        setDailyFullData(data.map(item => ({ ...item, reportType: 'daily' })))
      })
      .catch(error => {
        setDailyFullData([])
        console.log(error)
      })
  }

  async function parameterImportPeriod() {
    const result = await getParameterImportPeriod()
    if (!_.isBoolean(result)) {
      console.log(
        'erro ao obter parâmetro de verificação de turno/período',
        result
      )
      return
    }
    setUsePeriods(result)
  }

  async function parameterCostCenterClass() {
    const result = await getParameterCostCenterClass()
    if (!_.isArray(result.parameterValue)) {
      console.log(
        'erro ao obter parâmetro de centros de custo classificação',
        result
      )
      return
    }
    if (result.error) {
      notification.warning({
        message: formatMessage({ id: result.error }),
      })
    }
    setCostCenterIDs(result.parameterValue)
  }

  useEffect(() => {
    parameterImportPeriod()
    parameterCostCenterClass()
  }, [])

  return (
    <ReportContext.Provider
      value={{
        imperativeFiltersValues,
        imperativeFilterOptions,
        ResetImperativeFilters,
        SetImperativeFilters,
        optionalFilterOptions,
        ResetOptionalFilters,
        monthlyFullData,
        filteredDataMonthly: filteredData.filter(
          item => item.reportType === 'monthly'
        ),
        filteredDataDaily: filteredData.filter(
          item => item.reportType === 'daily'
        ),
        indicatorsFullData,
        Search,
        loading,
        record,
        setRecord,
        usePeriods,
        viewTbuTbs,
        setViewTbuTbs,
        dailySearch,
        costCenterIDs,
        dailyDates,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
