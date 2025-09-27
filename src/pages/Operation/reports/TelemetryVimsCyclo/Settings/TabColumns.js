import {
  createChooseMenu,
  formatDateTime,
  formatYesNo,
  searchType,
} from '@/utils/report/tableUtils'
import moment from 'moment'
import { formatMessage } from 'umi'

export const tabColumns = [
  {
    titleId: 'field.date.start',
    name: 'DataHoraInicio',
    type: searchType.date,
    width: 200,
    fixed: 'left',
  },
  {
    titleId: 'field.date.end',
    name: 'DataHoraFim',
    type: searchType.date,
    width: 200,
    // fixed: 'left',
  },
  {
    titleId: 'field.vims.cyclo.id',
    name: 'CicloID',
    type: searchType.text,
  },
  {
    titleId: 'field.equipment',
    name: 'Tag',
    type: searchType.text,
  },
  {
    titleId: 'field.latitude',
    name: 'Latitude',
    type: searchType.text,
  },
  {
    titleId: 'field.longitude',
    name: 'Longitude',
    type: searchType.text,
  },
  {
    titleId: 'field.altitude',
    name: 'Altitude',
    type: searchType.text,
  },
  {
    titleId: 'field.operator',
    name: 'Operador',
    type: searchType.text,
  },
  {
    titleId: 'field.weight',
    name: 'Peso',
    type: searchType.text,
  },
  {
    titleId: 'field.quantity.tips',
    name: 'QuantidadeConchadas',
    type: searchType.text,
  },
  {
    titleId: 'field.fuel.used',
    name: 'CombustivelUtilizado',
    type: searchType.text,
  },
  {
    titleId: 'field.stopped.full',
    name: 'TempoParadoCheio',
    type: searchType.text,
  },
  {
    titleId: 'field.stopped.empty',
    name: 'TempoParadoVazio',
    type: searchType.text,
  },
  {
    titleId: 'field.moving.full',
    name: 'TempoMomimentandoCheio',
    type: searchType.text,
  },
  {
    titleId: 'field.moving.empty',
    name: 'TempoMomimentandoVazio',
    type: searchType.text,
  },
  {
    titleId: 'field.loading',
    name: 'TempoCarregamento',
    type: searchType.text,
  },
  {
    titleId: 'field.distance.moving.empty',
    name: 'DistanciaDeslocandoVazio',
    type: searchType.text,
  },
  {
    titleId: 'field.distance.moving.full',
    name: 'DistanciaDeslocandoCheio',
    type: searchType.text,
  },
  {
    titleId: 'field.data.hora.inicio.ciclo.easymine',
    name: 'EasymineCicloDataHoraInicio',
    type: searchType.date,
    width: 300,
  },
  {
    titleId: 'field.data.hora.fim.ciclo.easymine',
    name: 'EasymineCicloDataHoraFim',
    type: searchType.date,
    width: 300,
  },
]

export const tabColumnsMap = item => {
  const {
    DataHoraInicio,
    DataHoraFim,
    EasymineCicloDataHoraInicio,
    EasymineCicloDataHoraFim,
    Operador,
  } = item

  return {
    ...item,
    DataHoraInicio: formatDateTime(DataHoraInicio),
    DataHoraFim: formatDateTime(DataHoraFim),
    EasymineCicloDataHoraInicio: formatDateTime(
      EasymineCicloDataHoraInicio,
      'YYYY-MM-DD HH:mm:ss',
      true
    ),
    EasymineCicloDataHoraFim: formatDateTime(
      EasymineCicloDataHoraFim,
      'YYYY-MM-DD HH:mm:ss',
      true
    ),
    Operador: Operador
      ? Operador
      : formatMessage({ id: 'expressions.no.operator' }),
  }
}
