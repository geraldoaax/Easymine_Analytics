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
    titleId: 'field.equipment',
    name: 'Equipamento',
    type: searchType.text,
    width: 150,
  },

  {
    titleId: 'field.hourmeter',
    name: 'Horimetro',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.odometer',
    name: 'Odometro',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.speed',
    name: 'Velocidade',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.rpm',
    name: 'RPM',
    type: searchType.text,
    width: 150,
  },

  {
    titleId: 'field.fuel.level',
    name: 'FuelLevel',
    type: searchType.text,
    width: 150,
  },

  {
    titleId: 'field.fuel.rate',
    name: 'FuelRate',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.fuel.consumption',
    name: 'FuelConsumption',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.latitude',
    name: 'Latitude',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.longitude',
    name: 'Longitude',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.altitude',
    name: 'Altitude',
    type: searchType.text,
    width: 150,
  },

  {
    titleId: 'field.version',
    name: 'Versao',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.id',
    name: 'ID',
    type: searchType.text,
  },
]

export const tabColumnsMap = item => {
  const {
    DataInicio,
    Velocidade,
    Operador,
    Frente,
    Horimetro,
    Odometro,
    Massa,
    RPM,
    FuelRate,
    FuelConsumption,
    ValorRefAltaRPM,
    TempoRefAltaRPM,
    FuelLevel,
    Ocorrencia,
    Material,
  } = item

  return {
    ...item,
    DataHoraInicio: formatDateTime(DataInicio),
    Velocidade: (Velocidade ?? 0).toFixed(2),
    Horimetro: (Horimetro ?? 0).toFixed(2),
    Odometro: (Odometro ?? 0).toFixed(2),
    Massa: (Massa ?? 0).toFixed(2),
    FuelRate: (FuelRate ?? 0).toFixed(2),
    FuelConsumption: (FuelConsumption ?? 0).toFixed(2),
    FuelLevel: (FuelLevel ?? 0).toFixed(2),
    ValorRefAltaRPM: (ValorRefAltaRPM ?? 0).toFixed(2),
    RPM: (RPM ?? 0).toFixed(2),
    Operador: Operador
      ? Operador
      : formatMessage({ id: 'expressions.no.operator' }),
    Frente: Frente ? Frente : formatMessage({ id: 'expressions.no.activity' }),
    Ocorrencia: Ocorrencia
      ? Ocorrencia
      : formatMessage({ id: 'expressions.no.occurrence' }),
    Material: Material
      ? Material
      : formatMessage({ id: 'expressions.no.material' }),
  }
}
