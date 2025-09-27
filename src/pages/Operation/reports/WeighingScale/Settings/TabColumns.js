import {
  formatDateTime,
  formatNumber,
  formatYesNo,
  searchType,
} from '@/utils/report/tableUtils'
import moment from 'moment'

export const tabColumns = [
  {
    titleId: 'field.detailCycle.CicloID',
    name: 'CicloID',
    type: searchType.text,
    width: 250,
    fixed: 'left',
  },
  {
    titleId: 'field.date',
    name: 'Data',
    type: searchType.date,
    width: 200,
  },
  {
    titleId: 'field.shift',
    name: 'Turno',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.tag',
    name: 'Tag',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.transportFleet',
    name: 'Frota',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.operator',
    name: 'Operador',
    type: searchType.text,
    width: 400,
  },
  {
    titleId: 'field.activity',
    name: 'Frente',
    type: searchType.text,
    width: 600,
  },
  {
    titleId: 'field.origin',
    name: 'Origem',
    type: searchType.text,
    width: 300,
  },
  {
    titleId: 'field.destination',
    name: 'Destino',
    type: searchType.text,
    width: 300,
  },
  {
    titleId: 'field.typeActivity',
    name: 'FrenteTipo',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.materialSpecification',
    name: 'EspecificacaoMaterial',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.material',
    name: 'Material',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.weighingDate',
    name: 'DataPesagem',
    type: searchType.date,
    width: 200,
  },
  {
    titleId: 'field.grossWeight',
    name: 'PesoBruto',
    type: searchType.number,
    width: 200,
  },
  {
    titleId: 'field.netWeight',
    name: 'PesoLiquido',
    type: searchType.number,
    width: 200,
  },
  {
    titleId: 'field.tare',
    name: 'Tara',
    type: searchType.number,
    width: 200,
  },
  {
    titleId: 'field.equipment.load',
    name: 'EquipamentoCarga',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.loadOperator',
    name: 'OperadorCarga',
    type: searchType.text,
    width: 400,
  },
  {
    titleId: 'field.massProduction',
    name: 'MassaProducao',
    type: searchType.number,
    width: 200,
  },
  {
    titleId: 'field.loadCorrection',
    name: 'CorrecaoCarga',
    type: searchType.boolean,
    width: 200,
  },
]

export const tabColumnsMap = item => {
  return {
    ...item,
    Data: formatDateTime(moment(item['Data'], 'DD/MM/YYYY HH:mm:ss').utc(true)),
    DataPesagem: formatDateTime(
      moment(item['DataPesagem'], 'DD/MM/YYYY HH:mm:ss').utc(true)
    ),
    CorrecaoCarga: formatYesNo(item['CorrecaoCarga']),
    MassaProducao: formatNumber(item['MassaProducao']),
    PesoBruto: formatNumber(item['PesoBruto']),
    PesoLiquido: formatNumber(item['PesoLiquido']),
    Tara: formatNumber(item['Tara']),
    MassaProducao: formatNumber(item['MassaProducao']),
  }
}
