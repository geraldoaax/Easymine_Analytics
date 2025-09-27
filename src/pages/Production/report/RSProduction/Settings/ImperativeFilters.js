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
    name: 'equipamentoID',
    initial: -1,
    titleId: 'field.tag',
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
    name: 'especMaterialID',
    initial: -1,
    titleId: 'field.production.materialSpecification',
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
    name: 'tipoAtividadeID',
    initial: -1,
    titleId: 'field.costCenterClassification',
  },
]
