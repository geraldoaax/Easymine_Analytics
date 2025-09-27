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
  const {
    dateStart,
    dateEnd,
    equipamentoID,
    equipamentoSetorID,
    equipamentoClassificacaoID,
    especMaterialID,
    materialID,
    origemID,
    destinoID,
    turnoID,
    turmaID,
    frotaTransporteID,
    tipoAtividadeID,
  } = imperativeFiltersValues;

  const dataInicial = momentTz(dateStart).format('YYYY-MM-DD HH:mm:ss');
  const dataFinal = momentTz(dateEnd).format('YYYY-MM-DD HH:mm:ss');

  return {
    dataInicial,
    dataFinal,
    UsuarioID,
    equipamentoID: equipamentoID?.toString(),
    equipamentoSetorID: equipamentoSetorID?.toString(),
    equipamentoClassificacaoID: equipamentoClassificacaoID?.toString(),
    especMaterialID: especMaterialID?.toString(),
    materialID: materialID?.toString(),
    origemID: origemID?.toString(),
    destinoID: destinoID?.toString(),
    turnoID: turnoID?.toString(),
    turmaID: turmaID?.toString(),
    frotaTransporteID: frotaTransporteID?.toString(),
    tipoAtividadeID: tipoAtividadeID?.toString(),
  };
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
        searchData
      }}
    >
      {children}
    </ReportContext.Provider>
  )
}
