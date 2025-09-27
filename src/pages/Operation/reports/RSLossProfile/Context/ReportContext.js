import { createContext, useState } from 'react'
import { useSelector } from 'dva'
import momentTz from 'moment-timezone'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { useOptionalFilter } from '@/Hooks/useOptionalFilter'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'

export const ReportContext = createContext()

export const ReportProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [searchData, setSearchData] = useState()
  const currentUser = useSelector(state => state.user.currentUser)
  const  UsuarioID  = currentUser?.UsuarioID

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
    const {
      DT1,
      DT2,
      CLASSIFICACAO,
      SETORID,
      equipamentoID,
      equipamentoModeloID,
      turnoID,
      turmaID,
    } = imperativeFiltersValues

    const dataInicial = momentTz(DT1).format('YYYY-MM-DD HH:mm:ss')
    const dataFinal = momentTz(DT2).format('YYYY-MM-DD HH:mm:ss')
    return {
      dataInicial,
      dataFinal,
      CLASSIFICACAO: CLASSIFICACAO?.toString(),
      SETORID: SETORID?.toString(),
      USUARIOID: UsuarioID,
      equipamentoModeloID: equipamentoModeloID?.toString(),
      equipamentoID: equipamentoID?.toString(),
      turnoID: turnoID?.toString(),
      turmaID: turmaID?.toString(),
    }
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
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
