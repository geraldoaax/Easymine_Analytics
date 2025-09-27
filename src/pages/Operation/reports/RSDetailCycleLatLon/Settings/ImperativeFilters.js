import { getTodayFinalDate, getTodayInitialDate } from '@/utils/Dates'

export const imperativeFiltersSettings = [
  {
    name: 'dateStart',
    initial: () => getTodayInitialDate(),
    titleId: 'date.start',
    useAsStartDate: true,
  },
  {
    name: 'dateEnd',
    initial: () => getTodayFinalDate(),
    titleId: 'date.end',
    useAsEndDate: true,
  },
  {
    name: 'equipamentoSetorID',
    initial: -1,
    titleId: 'field.Sector',
  },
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
  {
    name: 'tipoAtividadeID',
    initial: -1,
    titleId: 'field.costCenterClassification',
  },
  {
    name: 'materialID',
    initial: -1,
    titleId: 'field.material',
  },
  {
    name: 'origemID',
    initial: -1,
    titleId: 'field.origin',
  },
  {
    name: 'destinoID',
    initial: -1,
    titleId: 'field.destiny',
  },
  {
    name: 'dmtCheioInicial',
    initial: '-∞',
    titleId: 'field.initial.full.dmt',
  },
  {
    name: 'dmtCheioFinal',
    initial: '∞',
    titleId: 'field.final.full.dmt',
  },
  {
    name: 'turnoID',
    initial: -1,
    titleId: 'field.shift',
  },
  {
    name: 'turmaID',
    initial: -1,
    titleId: 'field.team',
  },
  {
    name: 'proprietarioID',
    initial: -11,
    titleId: 'field.owner',
  },
  {
    name: 'equipamentoCargaID',
    initial: -1,
    titleId: 'field.equipment.load',
  },
  {
    name: 'operadorID',
    initial: -1,
    titleId: 'field.operator',
  },
  {
    name: 'frotaTransporteID',
    initial: -1,
    titleId: 'field.transportFleet',
  },
  {
    name: 'cicloID',
    initial: '',
    titleId: 'field.cyclo.id',
  },
]
