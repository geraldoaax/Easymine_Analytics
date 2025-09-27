import { createContext, useState } from 'react'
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
    const { currentMovement, Origem, Tipo } = imperativeFiltersValues

    return {
      Origem: currentMovement ? -1 : Origem,
      Tipo,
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
