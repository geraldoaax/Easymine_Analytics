import { createContext, useState } from 'react'
import { notification } from 'antd'
import { formatMessage } from 'umi'
import momentTz from 'moment-timezone'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import { useSelector } from 'dva'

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
      SETORID,
      USUARIOID,
      equipamentoID,
      equipamentoClassificacaoID,
      equipamentoTipoID,
      turnoID,
      turmaID,
    } = imperativeFiltersValues

    const dataInicial = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss')
    const dataFinal = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss')
    const currentUser = useSelector(state => state.user.currentUser)

    return {
      dataInicial,
      dataFinal,
      SETORID: SETORID?.toString(),
      USUARIOID: currentUser.UsuarioID,
      equipamentoClassificacaoID: equipamentoClassificacaoID?.toString(),
      equipamentoTipoID: equipamentoTipoID?.toString(),
      equipamentoID: equipamentoID?.toString(),
      // turnoID: turnoID?.toString(),
      // turmaID: turmaID?.toString(),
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
