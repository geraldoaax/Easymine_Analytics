import { createContext, useState } from 'react'
import { notification } from 'antd'
import { useSelector } from 'dva'
import momentTz from 'moment-timezone'
import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import { imperativeFiltersSettings } from '../Settings/ImperativeFilters'
import { optionalFiltersSettings } from '../Settings/OptionalFilters'
import { formatMessage } from 'umi'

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
    // const { tipoMaterialID } = optionalFiltersValues;
    const {
      dateStart,
      dateEnd,
      CENTRODECUSTOID,
      tipoMaterialID,
      PROPRIETARIOID,
      SETORID,
    } = imperativeFiltersValues

    const dataInicial = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss')
    const dataFinal = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss')
    return {
      dataInicial,
      dataFinal,
      CENTRODECUSTOID,
      UsuarioID,
      tipoMaterialID: tipoMaterialID?.toString(),
      PROPRIETARIOID: PROPRIETARIOID?.toString(),
      SETORID: SETORID?.toString(),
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
