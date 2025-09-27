import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { createContext, useState } from 'react'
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

  // Configure os filtros que serão enviados para o Report Server
  function getFilters() {
    const { ExampleFilterID } = imperativeFiltersValues
    return {
      ExampleFilterID,
      // Adicione outros filtros aqui conforme configurado em ImperativeFilters.js
    }
  }

  return (
    <ReportContext.Provider
      value={{
        imperativeFiltersValues,
        ResetImperativeFilters,
        Search,
        imperativeFilterOptions,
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
