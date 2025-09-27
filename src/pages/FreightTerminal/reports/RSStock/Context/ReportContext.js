import { createContext, useState } from 'react'
import { useSelector } from 'dva'
import momentTz from 'moment-timezone'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'

export const ReportContext = createContext()

export const ReportProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [searchData, setSearchData] = useState()
  const currentUser = useSelector(state => state.user.currentUser)
  const { UsuarioID } = currentUser
  const [reportTypeMode, setReportTypeMode] = useState('Area')

  const {
    imperativeFiltersValues: optionalFiltersValues,
    imperativeFilterOptions: optionalFilterOptions,
    ResetImperativeFilters: ResetOptionalFilters,
  } = useImperativeFilter(optionalFiltersSettings)

  const {
    imperativeFiltersValues,
    imperativeFilterOptions,
    ResetImperativeFilters,
  } = useImperativeFilter(imperativeFiltersSettings)

  const Search = async () => {
    setSearchData(new Date().getTime())
  }

  function getFilters() {
    // const { } = optionalFiltersValues;
    const { AreaID, OrigemID, MaterialID, ClienteID } = imperativeFiltersValues
    if (reportTypeMode === 'Area') {
      return {
        AreaID,
        OrigemID,
        MaterialID,
        ClienteID,
      }
    }
    return
  }

  /**
   *
   * @param {'Area'|'Origin'|'Client'} mode
   */
  const updateReportTypeMode = mode => {
    console.log('updateReportTypeMode', mode)
    setReportTypeMode(mode)
  }

  return (
    <ReportContext.Provider
      value={{
        imperativeFiltersValues,
        optionalFiltersValues,
        ResetImperativeFilters,
        ResetOptionalFilters,
        Search,
        imperativeFilterOptions,
        optionalFilterOptions,
        loading,
        setLoading,
        getFilters,
        searchData,
        updateReportTypeMode,
        reportTypeMode,
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
