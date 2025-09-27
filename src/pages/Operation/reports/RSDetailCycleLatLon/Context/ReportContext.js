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
      equipamentoSetorID,
      //equipamentoClassificacaoID,
      equipamentoID,
      tipoAtividadeID,
      especMaterialID = -1,
      materialID,
      origemID,
      destinoID,
      dmtCheioInicial,
      dmtCheioFinal,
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
      dmtCheioInicial < 0 || dmtCheioInicial === '-∞' ? -1 : dmtCheioInicial
    const dmtEnd =
      dmtCheioFinal === '∞' || dmtCheioFinal === 1e100 ? -1 : dmtCheioFinal
    return {
      dataInicial,
      dataFinal,
      UsuarioID,
      equipamentoSetorID: equipamentoSetorID?.toString(),
      //equipamentoClassificacaoID: equipamentoClassificacaoID?.toString(),
      equipamentoID: equipamentoID?.toString(),
      tipoAtividadeID: tipoAtividadeID?.toString(),
      especMaterialID: especMaterialID?.toString(),
      materialID: materialID?.toString(),
      origemID: origemID?.toString(),
      destinoID: destinoID?.toString(),
      dmtCheioInicial: dmtStart,
      dmtCheioFinal: dmtEnd,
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
