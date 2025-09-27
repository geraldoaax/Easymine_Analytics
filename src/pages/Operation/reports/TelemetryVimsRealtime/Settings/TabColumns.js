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
    titleId: 'field.data.time',
    name: 'DataHoraInicio',
    type: searchType.date,
    width: 200,
    fixed: 'left',
  },
  {
    titleId: 'field.vims.realtime.id',
    name: 'RealtimeID',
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
    with: 300,
  },
  {
    titleId: 'field.hourmeter',
    name: 'Horimetro',
    type: searchType.text,
  },
  {
    titleId: 'field.odometer',
    name: 'Odometro',
    type: searchType.text,
  },

  {
    titleId: 'field.speed',
    name: 'Velocidade',
    type: searchType.text,
  },
  {
    titleId: 'field.rpm',
    name: 'RPM',
    type: searchType.text,
  },
  {
    titleId: 'field.temperature',
    name: 'TemperaturaMotor',
    type: searchType.text,
    split: true,
  },
  {
    titleId: 'field.tipping',
    name: 'Basculando',
    type: searchType.text,
  },
  {
    titleId: 'field.break',
    name: 'Freio',
    type: searchType.text,
    filters: createChooseMenu(['expressions.yes', 'expressions.no']),
  },
  {
    titleId: 'field.instant.weight',
    name: 'PesoInstantaneo',
    type: searchType.text,
  },
  {
    titleId: 'field.occurrence.vims',
    name: 'OcorrenciaVims',
    type: searchType.text,
  },
  {
    titleId: 'field.fuel.level',
    name: 'NivelCombustivel',
    type: searchType.text,
  },

  {
    titleId: 'field.fuel.rate',
    name: 'TaxaConsumoCombustivel',
    type: searchType.text,
  },
  {
    titleId: 'field.pressure.left.front',
    name: 'PressaoEsquerdaFrente',
    type: searchType.text,
  },
  {
    titleId: 'field.pressure.right.front',
    name: 'PressaoDireitaFrente',
    type: searchType.text,
  },
  {
    titleId: 'field.pressure.left.back',
    name: 'PressaoEsquerdaTras',
    type: searchType.text,
  },
  {
    titleId: 'field.pressure.right.back',
    name: 'PressaoDireitaTras',
    type: searchType.text,
  },
]

export const tabColumnsMap = item => {
  const { DataHoraInicio, Basculando, FreioPedal, Velocidade, Operador } = item

  return {
    ...item,
    DataHoraInicio: formatDateTime(DataHoraInicio),
    Basculando: formatYesNo(Basculando),
    Freio: formatYesNo(FreioPedal),
    Velocidade: Velocidade ? Velocidade.toFixed(2) : '0,00',
    Operador: Operador
      ? Operador
      : formatMessage({ id: 'expressions.no.operator' }),
  }
}
