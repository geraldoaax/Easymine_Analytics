import {
  createChooseMenu,
  formatDateTime,
  formatTime,
  formatDate,
  formatYesNo,
  searchType,
} from '@/utils/report/tableUtils'
import moment from 'moment'
import { formatMessage } from 'umi'
import StringMask from 'string-mask'

function converteInteiroParaDecimal(numero) {
  return (numero.toFixed(2));
}

export const tabColumns = [
  {
    titleId: 'field.virtualTachograph.area',
    name: 'Area',
    type: searchType.text,
    width: 130,
    fixed: 'left',
  },
  {
    titleId: 'field.virtualTachograph.climate',
    name: 'Clima',
    type: searchType.text,
    width: 100,
    fixed: 'left',
  },
  {
    titleId: 'field.virtualTachograph.tag',
    name: 'Tag',
    type: searchType.text,
    width: 100,
    fixed: 'left',
  },
  {
    titleId: 'field.virtualTachograph.operator',
    name: 'Operador',
    type: searchType.text,
    width: 200,
    // split: true,
  },
  {
    titleId: 'field.virtualTachograph.hour',
    name: 'Hora',
    type: searchType.date,
    width: 200,
    // split: true,
  },
  {
    titleId: 'field.virtualTachograph.shift',
    name: 'Turno',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.virtualTachograph.speedMin',
    name: 'VelocidadeMin',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.virtualTachograph.speed',
    name: 'Velocidade',
    type: searchType.text,
    width: 110,
  },
  {
    titleId: 'field.virtualTachograph.speedMax',
    name: 'VelocidadeMax',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'equipment.title.equipmentsTrackerType',
    name: 'EquipamentoTipoRastreamento',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'equipment.title.equipmentsModel',
    name: 'EquipamentoModelo',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'equipment.title.equipmentsType',
    name: 'EquipamentoTipo',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'equipment.title.equipmentsClassification',
    name: 'EquipamentoClassificacao',
    type: searchType.text,
    width: 150,
  },
]


export const tabColumnsMap = item => {

  return {
    ...item,
    Hora: formatDateTime(item['Hora']),
    Velocidade: String(item['Velocidade']),
    VelocidadeMin: String(item['VelocidadeMin']),
    VelocidadeMax: String(item['VelocidadeMax']),
  }

}
