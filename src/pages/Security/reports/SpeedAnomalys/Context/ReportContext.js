import { createContext, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import moment from 'moment'
import { isNumber } from '@/utils/mathUtils'
import { useOptionalFilter } from '@/Hooks/useOptionalFilter'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'

import { fetch } from '../Services/api'
import { tabColumnsMap } from '../Settings/TabColumns'

const PER_PAGE = 10

export const ReportContext = createContext()

export const ReportProvider = ({ children }) => {
  const [fullData, setFullData] = useState([])

  const [loading, setLoading] = useState(false)
  const [visibleModalLookMap, setVisibleModalLookMap] = useState(false)

  const [record, setRecord] = useState(null)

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

  //------------------------------------------------------------------\\

  const LoadNext = page => {
    return new Promise((resolve, reject) => {
      const nextPage = page + 1
      fetch({ ...imperativeFiltersValues, page: nextPage, perPage: PER_PAGE })
        .then(response => {
          if (!_.isArray(response)) {
            console.log('response', response)
            return reject('Unknown data format')
          }

          setFullData(prev =>
            nextPage === 1 ? response : [...prev, ...response]
          )

          if (response.length < PER_PAGE) {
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

  const showLookMap = () => {
    setVisibleModalLookMap(true)
  }

  const hideLookMap = () => {
    setVisibleModalLookMap(false)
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

  //TODO: implement
  const ResetLoad = () => {}

  const Search = async () => {
    if (loading) return
    await StartLoad()
  }

  // useEffect(() => {
  //   console.log('fullData', fullData)
  // }, [fullData])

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
        showLookMap,
        hideLookMap,
        visibleModalLookMap,
        record,
        setRecord,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
