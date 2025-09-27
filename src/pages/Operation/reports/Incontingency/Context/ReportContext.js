import { createContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import moment from 'moment'
import { isNumber } from '@/utils/mathUtils'
import { useOptionalFilter } from '@/Hooks/useOptionalFilter'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'

import { fetch, disregardFetch } from '../Services/api'
import { tabColumnsMap } from '../Settings/TabColumns'
import { useParameterAsNumber } from '@/Hooks/useParameter'

const PER_PAGE = 10

export const ReportContext = createContext()

export const ReportProvider = ({ children }) => {
  const [fullData, setFullData] = useState([])
  const [loading, setLoading] = useState(false)
  const [sectorSearch, setSectorSearch] = useState(0)
  const [
    imperativeFilterErrorFields,
    setImperativeFilterErrorFields,
  ] = useState({})
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const [selectedControleHoraIDs, setSelectedControleHoraIDs] = useState([])
  const dmtTolerance = useParameterAsNumber(133, 30)

  

  const {
    filteredData,
    optionalFilterOptions,
    ResetOptionalFilters,
  } = useOptionalFilter(
    tabColumnsMap ? fullData.map(item => (tabColumnsMap({ ...item, dmtTolerance }))) : fullData,
    optionalFiltersSettings
  )

  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
  } = useImperativeFilter(imperativeFiltersSettings)

  const [mapRecord, setMapRecord] = useState(null)
  const [controlContigencyDMTRecord, setControlContigencyDMTRecord] = useState(
    null
  )

  const [moChangeMass, setMoChangeMass] = useState(false)
  const [moChangeDMT, setMoChangeDMT] = useState(false)
  const [moDisregard, setMoDisregard] = useState(false)
  const [moChangeActivity, setMoChangeActivity] = useState(false)
  const [moVisible, setMoVisible] = useState(false)
  const [moLoadingAndDumpingPoint, setMoLoadingAndDumpingPoint] = useState(false)

  const [disregardCycle, setDisregardCycle] = useState(false)

  //------------------------------------------------------------------\\

  const MergeWithFullData = dataUpdated => {
    if (!_.isArray(dataUpdated))
      return console.error(
        'MergeWithFullData: dataUpdated is not an array',
        dataUpdated
      )

    setFullData(prev =>
      prev.map(item => {
        const updatedItem = dataUpdated.find(
          updatedItem => updatedItem.CicloID === item.CicloID
        )
        if (updatedItem) {
          return {
            ...item,
            ...updatedItem,
          }
        }
        return item
      })
    )
  }

  const LoadByCyclo = async ({ DataHoraInicio, DataHoraFim }) => {
    const dateStartSearch =
      typeof imperativeFiltersValues.dateStart === 'string'
        ? imperativeFiltersValues.dateStart
        : imperativeFiltersValues.dateStart.format('YYYY-MM-DD HH:mm:ss')

    const dateStart = DataHoraInicio
      ? moment(DataHoraInicio)
        .utc(false)
        .format('YYYY-MM-DD HH:mm:ss')
      : dateStartSearch

    const dateEnd = moment(DataHoraFim)
      .utc(false)
      .format('YYYY-MM-DD HH:mm:ss')

    try {
      const result = await fetch({
        ...imperativeFiltersValues, //manter os filtros imperativos
        dateStart,
        dateEnd,
        page: 1,
      })

      MergeWithFullData(result)
    } catch (error) {
      console.log('LoadByCyclo.error', error)
    }
  }

  const deleteByCyclo = CicloID => {
    setFullData(prev => prev.filter(item => item.CicloID !== CicloID))
  }

  const LoadNext = async page => {
    return new Promise(async (resolve, reject) => {
      const nextPage = page + 1
      const dateEnd =
        typeof imperativeFiltersValues.dateEnd === 'string'
          ? imperativeFiltersValues.dateEnd
          : imperativeFiltersValues.dateEnd.format('YYYY-MM-DD HH:mm:ss')
      const dateStart =
        typeof imperativeFiltersValues.dateStart === 'string'
          ? imperativeFiltersValues.dateStart
          : imperativeFiltersValues.dateStart.format('YYYY-MM-DD HH:mm:ss')
      const disregard = imperativeFiltersValues.disregard
      setDisregardCycle(disregard)
      setSectorSearch(imperativeFiltersValues.sectorId)

      const updated = imperativeFiltersValues.updated

      let cicles = []
      cicles = await disregardFetch({
        ...imperativeFiltersValues,
        dateStart,
        dateEnd,
      })

      fetch({
        ...imperativeFiltersValues,
        dateStart,
        dateEnd,
        page: nextPage,
        perPage: PER_PAGE,
      })
        .then(response => {
          if (!_.isArray(response)) {
            return reject('Unknown data format')
          }
          let filteredResponse = response

          // Filtrar os dados de response
          // Filtrar response com base em cicles
          if (disregard) {
            filteredResponse = response
              .map(item => ({
                ...item,
                disregard: true,
                key: item.CicloID,
              }))
              .filter(item =>
                cicles.some(cicle => cicle.CicloID === item.CicloID)
              )
          } else {
            if (cicles) {
              filteredResponse = response
                .map(item => ({
                  ...item,
                  key: item.CicloID,
                }))
                .filter(
                  item => !cicles.some(cicle => cicle.CicloID === item.CicloID)
                )
            }
          }


          // if (updated) {

          //   filteredResponse = filteredResponse.filter(
          //     item => item?.CicloValidacaoStatusID === -2
          //   )
          //           }

          setFullData(prev =>
            nextPage === 1 ? filteredResponse : [...prev, ...filteredResponse]
          )

          if (filteredResponse.length < PER_PAGE) {
            return resolve(0)
          }
          resolve(nextPage)
        })
        .catch(error => {
          console.log(error)
          reject(error)
        })
    })
  }

  const StartLoad = async () => {
    setLoading(true)

    let page = 0

    do {
      page = await LoadNext(page).catch(error => {
        setFullData([])
        console.log(error)
      })
    } while (isNumber(page) && page > 0)

    setLoading(false)
  }

  const handleClearRowSelection = () => {
    setSelectedRowKeys([])
  }

  const handleClearSelectedControleHoraIDs = () => {
    setSelectedControleHoraIDs([])
  }

  //TODO: implement
  const ResetLoad = () => { }

  const ResetErrorFields = () => {
    setImperativeFilterErrorFields({})
  }

  const UpdateFullData = fn => {
    if (!typeof fn === 'function')
      return console.error('updateFullData: fn is not a function')
    setFullData(prev => fn(prev))
  }

  const Search = async () => {
    handleClearRowSelection()
    handleClearSelectedControleHoraIDs()

    if (loading) return

    let errorFields = {}

    imperativeFilterOptions.forEach(item => {
      if (item.value === null || item.value === undefined) {
        errorFields[item.name] = formatMessage({ id: item.titleId })
      }
    })

    setImperativeFilterErrorFields(errorFields)

    if (Object.keys(errorFields).length > 0) return

    await StartLoad()
  }

  const openMap = record => {
    setMapRecord(record)
  }

  const closeMap = () => {
    setMapRecord(null)
  }

  const closeLoadingAndDumpingPoint = () => {
    setMoLoadingAndDumpingPoint(false)
  }

  const openControlContigencyDMT = record => {
    setControlContigencyDMTRecord(record)
  }

  const closeControlContigencyDMT = () => {
    setControlContigencyDMTRecord(null)
  }

  const openModalOptions = () => {
    setMoVisible(true)
  }

  const closeModalOptions = () => {
    setMoVisible(false)
  }

  return (
    <ReportContext.Provider
      value={{
        ResetImperativeFilters,
        ResetOptionalFilters,
        Search,
        LoadByCyclo,
        fullData,
        filteredData,
        loading,
        optionalFilterOptions,
        imperativeFilterOptions,
        imperativeFiltersValues,
        imperativeFilterErrorFields,
        ResetErrorFields,
        UpdateFullData,
        mapRecord,
        openMap,
        closeMap,
        controlContigencyDMTRecord,
        openControlContigencyDMT,
        closeControlContigencyDMT,
        selectedRowKeys,
        setSelectedRowKeys,
        selectedControleHoraIDs,
        setSelectedControleHoraIDs,
        sectorSearch,
        setSectorSearch,
        handleClearRowSelection,
        moChangeMass,
        setMoChangeMass,
        moChangeDMT,
        setMoChangeDMT,
        moDisregard,
        setMoDisregard,
        moVisible,
        closeModalOptions,
        openModalOptions,
        deleteByCyclo,
        disregardCycle,
        setDisregardCycle,
        moChangeActivity,
        setMoChangeActivity,
        moLoadingAndDumpingPoint,
        setMoLoadingAndDumpingPoint,
        closeLoadingAndDumpingPoint,

      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
