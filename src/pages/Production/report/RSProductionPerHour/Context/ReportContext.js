import { createContext, useState } from 'react'
import momentTz from 'moment-timezone'

import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'

export const ReportContext = createContext()

export const ReportProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [searchData, setSearchData] = useState()
  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
  } = useImperativeFilter(imperativeFiltersSettings)

  const Search = async () => {
    setSearchData(new Date().getTime())
  }

  function getFilters() {
    const {
      dateStart,
      dateEnd,
      setorID,
      tipo,
    } = imperativeFiltersValues

    const dataInicial = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss')
    const dataFinal = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss')

    const filters = {
      dateStart: dataInicial,
      dateEnd: dataFinal,
      setorID,
      tipo,
    }

    return filters
  }

  return (
    <ReportContext.Provider
      value={{
        imperativeFiltersValues,
        ResetImperativeFilters,
        imperativeFilterOptions,
        Search,
        loading,
        setLoading,
        getFilters,
        searchData,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
