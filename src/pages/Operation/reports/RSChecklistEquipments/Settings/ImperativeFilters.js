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
    name: 'setorID',
    initial: -1,
    titleId: 'field.Sector',
  },
  {
    name: 'equipamentoClassificacaoID',
    initial: -1,
    titleId: 'equipment.form.classification',
  },
  {
    name: 'equipamentoTipoID',
    initial: -1,
    titleId: 'SecurityAreaEquipType.column.EquipamentoTipo',
  },
  {
    name: 'equipamentoID',
    initial: -1,
    titleId: 'field.tag',
  },
  {
    name: 'proprietarioID',
    initial: -11,
    titleId: 'field.owner',
  },
  {
    name: 'equipamentoModeloID',
    initial: -1,
    titleId: 'field.fleet',
  },
  // {
  //   name: 'frotaTransporteID',
  //   initial: -1,
  //   titleId: 'field.transportFleet',
  // },
  // {
  //   name: 'frotaCargaID',
  //   initial: -1,
  //   titleId: 'field.cargoFleet',
  // },
  // {
  //   name: 'frotaInfraestruturaID',
  //   initial: -1,
  //   titleId: 'field.infraFleet',
  // },
  // {
  //   name: 'frotaApoioID',
  //   initial: -1,
  //   titleId: 'field.supportFleet',
  // },
  // {
  //   name: 'frotaDesmonteID',
  //   initial: -1,
  //   titleId: 'field.blastingFleet',
  // },
  {
    name: 'situacao',
    initial: -1,
    titleId: 'field.situation',
  },
  {
    name: 'horimetroInicial',
    initial:'-∞',
    titleId: 'equipment.StartHourmeter',
  },
  {
    name: 'horimetroFinal',
    initial: '∞',
    titleId: 'equipment.EndHourmeter',
  },

]
