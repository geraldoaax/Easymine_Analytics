import { getTodayFinalDate, getTodayInitialDate } from '@/utils/Dates'

export const imperativeFiltersSettings = [
  {
    name: 'dataInicial',
    initial: () => getTodayInitialDate(),
    titleId: 'date.start',
    useAsStartDate: true,
  },
  {
    name: 'dataFinal',
    initial: () => getTodayFinalDate(),
    titleId: 'date.end',
    useAsEndDate: true,
  },
  {
    name: 'TagPrefixo',
    initial: '',
    titleId: 'field.tag.prefix',
  },
  {
    name: 'TagNumero',
    initial: '',
    titleId: 'field.tag.number',
  },
  // {
  //   name: 'equipamentoSetorID',
  //   initial: -1,
  //   titleId: 'field.Sector',
  // },
  // {
  //   name: 'equipamentoClassificacaoID',
  //   initial: -1,
  //   titleId: 'equipment.form.classification',
  // },
  {
    name: 'equipamentoID',
    initial: -1,
    titleId: 'field.tag',
  },
]
