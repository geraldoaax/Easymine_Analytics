import {
  formatDateTime,
  formatYesNo,
  searchType,
} from '@/utils/report/tableUtils'
import moment from 'moment'
import { VALICAO_STATUS } from './Constants'

export const tabColumns = [
  {
    titleId: 'field.id',
    name: 'CicloID',
    type: searchType.text,
  },

  {
    titleId: 'field.equipment',
    name: 'Equipamento',
    type: searchType.text,
  },
  {
    titleId: 'field.origin',
    name: 'FrenteLocalOrigem',
    type: searchType.text,
  },
  {
    titleId: 'field.lavra.cut',
    name: 'CorteFrenteDeLavra',
    type: searchType.text,
  },
  {
    titleId: 'field.material',
    name: 'Material',
    type: searchType.text,
  },
  {
    titleId: 'field.destiny',
    name: 'FrenteLocalDestino',
    type: searchType.text,
  },
  {
    titleId: 'field.lithology.of.material',
    name: 'LitologiaMaterial',
    type: searchType.text,
  },
  {
    titleId: 'field.hour.start',
    name: 'HoraInicio',
    type: searchType.date,
  },
  {
    titleId: 'field.hour.end',
    name: 'HoraFim',
    type: searchType.date,
  },
  {
    titleId: 'field.cycle.time.empty',
    name: 'TempoVazio',
    type: searchType.text,
  },
  {
    titleId: 'field.cycle.time.full',
    name: 'TempoCheio',
    type: searchType.text,
  },
  {
    titleId: 'field.cycle.time',
    name: 'Tempo',
    type: searchType.text,
  },
  {
    titleId: 'field.distance.full',
    name: 'DistanciaCheioMetros',
    type: searchType.text,
  },
  {
    titleId: 'field.distance.planned',
    name: 'DistanciaPlanejadaMetros',
    type: searchType.text,
  },
  {
    titleId: 'field.distance.full.planned',
    name: 'DMT_cheio_planejada',
    type: searchType.text,
  },
  {
    titleId: 'field.incontinence.dmt',
    name: 'incontinencia_DMT',
    type: searchType.text,
  },

  {
    titleId: 'field.incontinence.bascula',
    name: 'incontinencia_bascula',
    type: searchType.text,
  },
  {
    titleId: 'field.incontinence.loading',
    name: 'incontinencia_carregamento',
    type: searchType.text,
  },
  {
    titleId: 'field.incontinence.dmt.contigency',
    name: 'DistanciaContigenciada',
    type: searchType.text,
  },
]

const formatNumber = (number, decimals = 2, unit = '') => {
  if (number === null || number === undefined) return null
  return Number(number).toFixed(decimals) + unit
}

export const tabColumnsMap = (item) => {
  const {
    DataHoraInicio,
    DataHoraFim,
    BasculaNoPoligono,
    CarregamentoNoPoligono,
    OCORRENCIAS,
    CICLOID,
    Origem,
    Destino,
    CentroCustoClassificacaoID,
    CentroCustoClassificacao,
    TagCarga,
    Tag,
    TempoCheio,
    TempoVazio,
    LitologiaMaterial,
    CicloValidacaoStatusID,
    DistanciaPlanejadaMetros,
    DistanciaCheioMetros,
    Material,
    MaterialID,
    ValorTipo,
    DistanciaContigenciada,
    dmtTolerance,
  } = item

  const DMT_cheio_planejada =
    (100 * DistanciaCheioMetros) / (DistanciaPlanejadaMetros + 0.00001)

  const limiteInferior = 100 - dmtTolerance
  const limiteSuperior = 100 + dmtTolerance

  const erro_DMT = DMT_cheio_planejada < limiteInferior || DMT_cheio_planejada > limiteSuperior
  const erro_bascula = BasculaNoPoligono === 0
  const erro_carregamento = CarregamentoNoPoligono === 0

  const validado = CicloValidacaoStatusID === VALICAO_STATUS.VALIDADO

  const viagem_incontinente =
    validado ||
    ValorTipo === 'CARGA' ||
    (!erro_DMT && !erro_bascula && !erro_carregamento)

  return {
    ...item,
    validado,
    viagem_incontinente: formatYesNo(viagem_incontinente),
    viagem_incontinente_boolean: viagem_incontinente,
    incontinencia_DMT: formatYesNo(!erro_DMT),
    incontinencia_bascula: formatYesNo(!erro_bascula),
    incontinencia_carregamento: formatYesNo(!erro_carregamento),
    DistanciaContigenciada: formatYesNo(DistanciaContigenciada),
    DistanciaContigenciada_boolean: DistanciaContigenciada,
    incontinencia_DMT_boolean: !erro_DMT,
    incontinencia_bascula_boolean: !erro_bascula,
    incontinencia_carregamento_boolean: !erro_carregamento,
    DMT_cheio_planejada: DistanciaPlanejadaMetros
      ? formatNumber(DMT_cheio_planejada, 2, '%')
      : '-',
    HoraInicio: formatDateTime(DataHoraInicio),
    HoraFim: formatDateTime(DataHoraFim),
    PoligonoBoolean:
      (BasculaNoPoligono === 0 || CarregamentoNoPoligono === 0) &&
      CicloValidacaoStatusID !== VALICAO_STATUS.VALIDADO,
    Ocorrencias: OCORRENCIAS,
    Tempo: moment
      .utc(moment(DataHoraFim).diff(moment(DataHoraInicio), 'milliseconds'))
      .format('HH:mm:ss'),
    CicloID: CICLOID,
    FrenteLocalOrigem: Origem,
    FrenteLocalDestino: Destino,
    Equipamento: Tag,
    EquipamentoCarga: TagCarga,
    CentroDeCustoID: CentroCustoClassificacaoID,
    CentroDeCusto: CentroCustoClassificacao,
    TempoCheio: moment.utc(TempoCheio).format('HH:mm:ss'),
    TempoVazio: moment.utc(TempoVazio).format('HH:mm:ss'),
    LitologiaMaterial: LitologiaMaterial || '-',
    MaterialID,
    Material: Material || '-',
  }
}
