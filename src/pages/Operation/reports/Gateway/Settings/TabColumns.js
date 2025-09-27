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
    titleId: 'field.id',
    name: 'ID',
    type: searchType.text,
  },
  {
    titleId: 'field.equipment',
    name: 'Equipamento',
    type: searchType.text,
  },
  {
    titleId: 'field.equipmentType',
    name: 'EquipamentoTipo',
    type: searchType.text,
  },
  {
    titleId: 'field.operator',
    name: 'Operador',
    type: searchType.text,
    with: 300,
  },
  {
    titleId: 'field.shift',
    name: 'Turno',
    type: searchType.text,
  },
  {
    titleId: 'field.occurrence',
    name: 'Ocorrencia',
    type: searchType.text,
  },
  {
    titleId: 'field.activity',
    name: 'Frente',
    type: searchType.text,
    width: 400,
  },
  {
    titleId: 'field.material',
    name: 'Material',
    type: searchType.text,
  },
  {
    titleId: 'field.massa',
    name: 'Massa',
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
    titleId: 'field.inputs',
    name: 'Entradas',
    type: searchType.text,
  },
  {
    titleId: 'field.outputs',
    name: 'Saidas',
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
    titleId: 'field.fuel.consumption',
    name: 'ConsumoCombustivel',
    type: searchType.text,
  },

  {
    titleId: 'field.ref.value.high.rpm',
    name: 'ValorRefAltaRPM',
    type: searchType.text,
  },
  {
    titleId: 'field.ref.time.high.rpm',
    name: 'TempoRefAltaRPM',
    type: searchType.text,
  },
  {
    titleId: 'field.version',
    name: 'Versao',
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
    TaxaConsumoCombustivel,
    ConsumoCombustivel,
    ValorRefAltaRPM,
    TempoRefAltaRPM,
    NivelCombustivel,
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
    TaxaConsumoCombustivel: (TaxaConsumoCombustivel ?? 0).toFixed(2),
    ConsumoCombustivel: (ConsumoCombustivel ?? 0).toFixed(2),
    ValorRefAltaRPM: (ValorRefAltaRPM ?? 0).toFixed(2),
    RPM: (RPM ?? 0).toFixed(2),
    NivelCombustivel: (NivelCombustivel ?? 0).toFixed(0) + '%',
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
