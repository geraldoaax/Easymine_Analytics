import { createContext, useEffect, useRef, useState } from 'react'
import { formatMessage } from 'umi'
import moment from 'moment'
import { isNumber } from '@/utils/mathUtils'
import { useOptionalFilter } from '@/Hooks/useOptionalFilter'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'

import { fetch } from '../Services/api'
import { tabColumnsMap } from '../Settings/TabColumns'
import { useSelector } from 'dva'
import { openNotificationWithIcon } from '@/utils/notifications'

const PER_PAGE = 10

export const ReportContext = createContext()

export const ReportProvider = ({ children }) => {
  const [fullData, setFullData] = useState([])
  const [isModalMapGlobal, setIsModalMapGlobal] = useState(false)

  const [loading, setLoading] = useState(false)
  const [isOpenMapModal, setIsOpenMapModal] = useState(false)
  const mapModalData = useRef(null)
  const mapModalGlobalData = useRef(null)

  const {
    filteredData,
    optionalFilterOptions,
    ResetOptionalFilters,
  } = useOptionalFilter(fullData, optionalFiltersSettings)

  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
  } = useImperativeFilter(imperativeFiltersSettings)

  const currentUser = useSelector(state => state.user.currentUser)

  //------------------------------------------------------------------
  const openMap = record => {
    mapModalData.current = record
    setIsOpenMapModal(true)
  }

  const closeMap = () => {
    mapModalData.current = null
    setIsOpenMapModal(false)
  }

  const openMapGlobal = (data) => {
    mapModalGlobalData.current = data
    setIsModalMapGlobal(true)
  }

  const closeMapGlobal = () => {
    mapModalGlobalData.current = null
    setIsModalMapGlobal(false)
  }

  const sortByDate = (data, property = 'dateTime') => {
    return data.sort((a, b) => {
      if (!a || !b || !a[property] || !b[property]) return 0
      const dateA = moment(a[property]).format('YYYYMMDD HH:mm:ss')
      const dateB = moment(b[property]).format('YYYYMMDD HH:mm:ss')

      return dateA - dateB
    })
  }

  const LoadNext = page => {
    const startPage = page === 1
    return new Promise((resolve, reject) => {
      fetch({
        ...imperativeFiltersValues,
        page,
        userid: currentUser?.UsuarioID,
      })
        .then(({ data: response, page, isFinished }) => {
          const nextPage = page + 1
          if (!_.isArray(response)) {
            return reject('Unknown data format')
          }

          setFullData(prev =>
            startPage ? [...response] : [...prev, ...response]
          )

          if (isFinished) {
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

    let page = 1
    sortByDate([])

    do {
      page = await LoadNext(page).catch(error => {
        setFullData([])
        console.log(error)
      })
    } while (isNumber(page) && page > 0)

    setLoading(false)
  }

  //TODO: implement
  const ResetLoad = () => { }

  const Search = async () => {
    if (loading) return
    await StartLoad()
  }

  // useEffect(() => {
  //   StartLoad().catch(error => {
  //     console.log(error)
  //   })
  // }, [])

  return (
    <ReportContext.Provider
      value={{
        ResetImperativeFilters,
        ResetOptionalFilters,
        Search,
        fullData,
        filteredData: tabColumnsMap
          ? filteredData.map(tabColumnsMap)
          : filteredData,
        loading,
        optionalFilterOptions,
        imperativeFilterOptions,
        imperativeFiltersValues,
        closeMap,
        openMap,
        isOpenMapModal,
        mapModalData,
        isModalMapGlobal,
        mapModalGlobalData,
        openMapGlobal,
        closeMapGlobal,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}