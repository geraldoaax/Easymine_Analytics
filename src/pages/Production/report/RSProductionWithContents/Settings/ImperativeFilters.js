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
    name: 'TipoAtividadeID',
    initial: -1,
    titleId: 'field.typeActivity',
  },
  {
    name: 'OrigemID',
    initial: -1,
    titleId: 'field.origin',
  },
  {
    name: 'DestinoID',
    initial: -1,
    titleId: 'field.destiny',
  },
  {
    name: 'EspecificacaoMaterialID',
    initial: -1,
    titleId: 'field.material.specification',
  },
  {
    name: 'MaterialID',
    initial: -1,
    titleId: 'field.material',
  },
  {
    name: 'Parametro1',
    initial: -1,
    titleId: 'field.lavra.cut',
  },
]
