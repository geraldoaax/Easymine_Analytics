import { searchType, getDefaultDateFormat } from '@/utils/report/tableUtils'
import moment from 'moment'
import { formatMessage } from 'umi'
import StringMask from 'string-mask'

function converteInteiroParaDecimal(numero) {
  return numero.toFixed(2)
}

export const tabColumns = [
  {
    titleId: 'field.tag',
    name: 'Tag',
    type: searchType.text,
    width: 200,
    fixed: 'left',
  },
  {
    titleId: 'field.operator',
    name: 'Operador',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.date',
    name: 'Data',
    type: searchType.date3,
    width: 200,
  },
  {
    titleId: 'field.shift',
    name: 'Turno',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.Sector',
    name: 'Setor',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.time.category.Cod',
    name: 'Codigo',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'operation.title.activity',
    name: 'Frente',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.hour.start',
    name: 'HoraInicio',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.hour.end',
    name: 'HoraTermino',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.totalTime',
    name: 'TempoTotal',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.initialHourMeter',
    name: 'HorimetroInicial',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.finalHourMeter',
    name: 'HorimetroFinal',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.totalHourMeter',
    name: 'HorimetroTotal',
    type: searchType.text,
    width: 200,
  },
]

export const tabColumnsMap = item => {
  const { Data, HorimetroInicial, HorimetroFinal, HorimetroTotal } = item

  return {
    ...item,
    Data: moment(Data, 'DD-MM-YYYY').format(getDefaultDateFormat()),
    HorimetroInicial: HorimetroInicial ? HorimetroInicial.toFixed(1) : '0.0',
    HorimetroFinal: HorimetroFinal ? HorimetroFinal.toFixed(1) : '0.0',
    HorimetroTotal: HorimetroTotal ? HorimetroTotal.toFixed(1) : '0.0',
  }
}
