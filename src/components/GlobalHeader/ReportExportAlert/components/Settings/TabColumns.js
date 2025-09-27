import {
  formatDateTime,
  formatYesNo,
  searchType,
} from '@/utils/report/tableUtils'
import moment from 'moment'

// ControleExportacaoRelatorioID	Descricao	Tipo	Parametros	Url	Erro	DataRequisicao	UsuarioRequisicao	DataConclusao	Ativo	DataCadastro	DataAlteracao	UsuarioRegistoID	UsuarioAlteracaoID

export const tabColumns = [
  {
    titleId: 'field.description',
    name: 'Descricao',
    type: searchType.text,
  },
  {
    titleId: 'field.date.request',
    name: 'DataRequisicao',
    type: searchType.date,
  },
]

export const tabColumnsMap = item => {
  const { DataRequisicao, Url } = item

  return {
    ...item,
    DataRequisicao: formatDateTime(DataRequisicao),
    Url: Url ? Url?.replace('@p0', '?') : null,
  }
}
