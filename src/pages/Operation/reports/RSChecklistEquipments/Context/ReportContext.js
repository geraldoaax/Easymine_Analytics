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
  const { UsuarioID } = currentUser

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
      dateStart,
      dateEnd,
      setorID,
      equipamentoClassificacaoID,
      equipamentoTipoID,
      equipamentoID,
      proprietarioID,
      equipamentoModeloID,
      situacao,
      horimetroInicial,
      horimetroFinal
    } = imperativeFiltersValues

    const  dataInicial = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss')
    const dataFinal = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss')
    const horimetroStart =
      horimetroInicial < 0 || horimetroInicial === '-∞' ? -1 : horimetroInicial
    const horimetroEnd =
      horimetroFinal === '∞' || horimetroFinal === 1e100 ? -1 : horimetroFinal
    return {
      dateStart: dataInicial,
      dateEnd: dataFinal,
      UsuarioID,
      setorID: setorID?.toString(),
      equipamentoClassificacaoID: equipamentoClassificacaoID?.toString(),
      equipamentoTipoID: equipamentoTipoID?.toString(),
      equipamentoID: equipamentoID?.toString(),
      proprietarioID: proprietarioID?.toString(),
      equipamentoModeloID: equipamentoModeloID?.toString(),
      situacao: situacao?.toString(),
      horimetroInicial: horimetroStart,
      horimetroFinal: horimetroEnd,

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
