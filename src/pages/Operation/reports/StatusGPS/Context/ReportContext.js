import { createContext, useState, useContext, useEffect } from 'react'
import { tabColumnsMap } from '../Settings/TabColumns'
import { fetchStatusGPS } from '../Services/api'
import { useOptionalFilter } from '@/Hooks/useOptionalFilter'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'

export const ReportContext = createContext()
export const useAppContext = () => useContext(ReportContext)

export const ReportProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [fullData, setFullData] = useState([])

  const {
    filteredData,
    optionalFilterOptions,
    ResetOptionalFilters,
  } = useOptionalFilter(fullData, optionalFiltersSettings)

  const LoadData = () => {
    setLoading(true)
    return new Promise((resolve, reject) => {
      fetchStatusGPS()
        .then(response => {
          if (!_.isArray(response)) {
            return reject('Unknown data format')
          }
          setFullData(response)
          return resolve(0)
        })
        .catch(error => {
          setFullData([])
          console.log(error)
          reject(error)
        })
        .finally(() => setLoading(false))
    })
  }

  const Search = async () => {
    if (loading) return
    await LoadData()
  }

  useEffect(() => {
    Search()
  }, [])

  return (
    <ReportContext.Provider
      value={{
        ResetOptionalFilters,
        filteredData: tabColumnsMap
          ? filteredData.map(tabColumnsMap)
          : filteredData,
        Search,
        loading,
        optionalFilterOptions,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
