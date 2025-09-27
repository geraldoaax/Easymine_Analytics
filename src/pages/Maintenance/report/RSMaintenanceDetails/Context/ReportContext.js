import { createContext, useState } from 'react'
import { notification } from 'antd'
import { formatMessage } from 'umi'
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
    const filters = Object.values(imperativeFiltersValues)
    if (filters.includes(undefined) || filters.includes([])) {
      notification.warning({
        message: formatMessage({ id: 'validator.filters.no.selected' }),
      })
      return
    }

    setSearchData(new Date().getTime())
  }

  function getFilters() {
    const {
      dateStart,
      dateEnd,
      setorID,
      equipamentoID,
      equipamentoClassificacaoID,
      equipamentoTipoID,
      proprietarioID,
      equipamentoModeloID,
      turnoID,
      turmaID,
      detalhada,
    } = imperativeFiltersValues

    const dataInicial = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss')
    const dataFinal = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss')
    return {
      dataInicial,
      dataFinal,
      setorID: setorID?.toString(),
      equipamentoID: equipamentoID?.toString(),
      equipamentoClassificacaoID: equipamentoClassificacaoID?.toString(),
      equipamentoTipoID: equipamentoTipoID?.toString(),
      proprietarioID: proprietarioID?.toString(),
      equipamentoModeloID: equipamentoModeloID?.toString(),
      turnoID: turnoID?.toString(),
      turmaID: turmaID?.toString(),
      detalhada: detalhada?.toString(),   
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
