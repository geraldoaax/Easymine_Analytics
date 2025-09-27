import { createContext, useState } from 'react'
import momentTz from 'moment-timezone'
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
    setSearchData(new Date().getTime())
  }

  function getFilters() {
    // const { } = optionalFiltersValues;
    const {
      dateStart,
      dateEnd,
      setorID,
      classificacaoID,
      equipamentoID,
      tipoAtividadeID,
      materialID,
      origemID,
      destinoID,
      dmtCheioBaixo,
      dmtCheioAlto,
      especificacaoMaterialID = -1,
      turnoID,
      turmaID,
      proprietarioID,
      equipamentoCargaID,
      operadorID,
      frotaTransporteID,
      cicloID,
    } = imperativeFiltersValues

    const dataInicial = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss')
    const dataFinal = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss')

    const dmtStart =
      dmtCheioBaixo < 0 || dmtCheioBaixo === '-∞' ? -1 : dmtCheioBaixo
    const dmtEnd =
      dmtCheioAlto === '∞' || dmtCheioAlto === 1e100 ? -1 : dmtCheioAlto

    return {
      dataInicial,
      dataFinal,
      setorID: setorID?.toString(),
      classificacaoID: classificacaoID?.toString(),
      equipamentoID: equipamentoID?.toString(),
      tipoAtividadeID: tipoAtividadeID?.toString(),
      especificacaoMaterialID: especificacaoMaterialID?.toString(),
      materialID: materialID?.toString(),
      origemID: origemID?.toString(),
      destinoID: destinoID?.toString(),
      dmtCheioBaixo: dmtStart,
      dmtCheioAlto: dmtEnd,
      turnoID: turnoID?.toString(),
      turmaID: turmaID?.toString(),
      proprietarioID: proprietarioID?.toString(),
      equipamentoCargaID: equipamentoCargaID?.toString(),
      operadorID: operadorID?.toString(),
      frotaTransporteID: frotaTransporteID?.toString(),
      cicloID: cicloID?.toString(),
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
