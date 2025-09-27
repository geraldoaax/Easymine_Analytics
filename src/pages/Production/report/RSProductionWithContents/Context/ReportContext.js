import { useImperativeFilter } from '@/Hooks/useImperativeFilter'
import momentTz from 'moment-timezone'
import { createContext, useState } from 'react'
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
    setSearchData(new Date().getTime())
  }

  function getFilters(options = { replaceNulls: true }) {
    // const { } = optionalFiltersValues;
    const {
      dateStart = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss'),
      dateEnd = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss'),
      TipoAtividadeID,
      OrigemID,
      DestinoID,
      EspecificacaoMaterialID,
      MaterialID,
      Parametro1,
    } = imperativeFiltersValues

    const dataInicial = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss')
    const dataFinal = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss')

    const filters = {
      dateStart: dataInicial,
      dateEnd: dataFinal,
      TipoAtividadeID,
      OrigemID,
      DestinoID,
      EspecificacaoMaterialID,
      MaterialID,
      Parametro1,
    }
    
    if (
      options?.replaceNulls &&
      (String(Parametro1) === '-1' ||
        Parametro1 === null ||
        Parametro1 === undefined)
    ) {
      delete filters.Parametro1
      filters['Parametro1:isnull'] = true
    }

    return filters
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
