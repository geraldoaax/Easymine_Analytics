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
  return (numero.toFixed(2)); }

export const tabColumns = [
  {
    titleId: 'field.lossProfile.date',
    name: 'Data',
    type: searchType.date2,
    width: 200,
    fixed: 'left',
  },
  {
    titleId: 'field.lossProfile.shift',
    name: 'Turno',
    type: searchType.text,
    // split: true,
  },
  {
    titleId: 'field.lossProfile.class',
    name: 'Turma',
    type: searchType.text,
    // split: true,
  },
  {
    titleId: 'field.lossProfile.tag',
    name: 'Tag',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.classification',
    name: 'Classificacao',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.designatedSector',
    name: 'EquipamentoSetorDescricao',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.fleet',
    name: 'Frota',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.model',
    name: 'Modelo',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.type',
    name: 'Tipo',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.sectorfront',
    name: 'FrenteSetorDescricao',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.origin',
    name: 'Origem',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.destiny',
    name: 'Destino',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.operator',
    name: 'Motorista',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.ocurrence',
    name: 'Ocorrencia',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.cod',
    name: 'Cod',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.lossProfile.startDate',
    name: 'DataHoraInicio',
    type: searchType.text,
  },
  {
    titleId: 'field.lossProfile.endDate',
    name: 'DataHoraTermino',
    type: searchType.text,
    split: true,
  },
  {
    titleId: 'field.lossProfile.hourTotal',
    name: 'HoraTotal',
    type: searchType.text,
    // split: true,
  },
  {
    titleId: 'field.lossProfile.total',
    name: 'Total',
    type: searchType.text,
    // split: true,
  },


]


export const tabColumnsMap = item => {

  if(moment.utc(item['DataHoraInicio']).format('HH:mm:ss') &&  moment.utc(item['DataHoraTermino']).format('HH:mm:ss') ){

    var segundos = moment.utc(item['DataHoraTermino']).diff(moment.utc(item['DataHoraInicio']))
    var d = moment.duration(segundos)
    var s = +Math.floor(d.asHours()) < 10 ? '0' + Math.floor(d.asHours()) + moment.utc(segundos).format(":mm:ss"): Math.floor(d.asHours()) + moment.utc(segundos).format(":mm:ss");
    item['HoraTotal'] = s
  }
  else{
    item['HoraTotal'] = '-'
  }

  return {
    ...item,
    DataHoraInicio: formatTime(item['DataHoraInicio']),
    Data: formatDate(item['Data']),
    DataHoraTermino: formatTime(item['DataHoraTermino']),
    Setor: item['EquipamentoSetorDescricao'],
    SetorID: item['EquipamentoSetorID'],
    Total: (item['Total']).toFixed(2)

  }

}
