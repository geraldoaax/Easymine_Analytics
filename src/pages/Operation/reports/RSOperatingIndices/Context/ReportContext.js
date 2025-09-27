import { createContext, useState } from 'react'
import { notification } from 'antd'
import momentTz from 'moment-timezone'
import { formatMessage } from 'umi'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { useOptionalFilter } from '@/Hooks/useOptionalFilter'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'

export const ReportContext = createContext()

export const ReportProvider = ({ children }) => {
  const [loading, setLoading] = useState(false)
  const [searchData, setSearchData] = useState()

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
    // const { } = optionalFiltersValues;
    const {
      dateStart,
      dateEnd,
      TypeID,
      equipmentClassificationID,
      equipamentoSetorID,
      equipamentoTipoID,
      equipamentoModeloID,
      equipamentoID,
      proprietarioID,
      turnoID,
      turmaID,
    } = imperativeFiltersValues

    const dataInicial = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss')
    const dataFinal = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss')

    return {
      dataInicial,
      dataFinal,
      TypeID,
      equipmentClassificationID: equipmentClassificationID?.toString(),
      equipamentoSetorID: equipamentoSetorID?.toString(),
      equipamentoTipoID: equipamentoTipoID?.toString(),
      equipamentoModeloID: equipamentoModeloID?.toString(),
      equipamentoID: equipamentoID?.toString(),
      proprietarioID: proprietarioID?.toString(),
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
