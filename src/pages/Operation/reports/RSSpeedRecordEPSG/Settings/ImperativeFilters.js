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
  {
      name: 'equipamentoClassificacaoID',
      initial: -1,
      titleId: 'equipment.form.classification',
   },
  {
    name: 'equipamentoID',
    initial: -1,
    titleId: 'field.tag',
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
    name: 'frotaTransporteID',
    initial: -1,
    titleId: 'field.transportFleet',
  },
  {
    name: 'ocorrenciaTipoID',
    initial: -1,
    titleId: 'field.typeOccurrence',
  },
  {
    name: 'frenteLocalOrigemID',
    initial: -1,
    titleId: 'field.origin',
  },
  {
    name: 'frenteLocalDestinoID',
    initial: -1,
    titleId: 'field.destiny',
  },
  {
    name: 'operadorID',
    initial: -1,
    titleId: 'field.operator',
  },
  {
    name: 'velocidadeInicial',
    initial: '-∞',
    titleId: 'field.speed.speedInitialInterval',
  },
  {
    name: 'velocidadeFinal',
    initial: '∞',
    titleId: 'field.speed.speedFinalInterval',
  },
]
