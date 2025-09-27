import { searchType } from '@/utils/report/tableUtils'

function converteInteiroParaDecimal(numero) {
  return numero.toFixed(2)
}

export const tabColumns = [
  {
    titleId: 'field.detailCycle.CicloID',
    name: 'CicloID',
    type: searchType.text,
    width: 200,
    fixed: 'left',
  },
  {
    titleId: 'field.year',
    name: 'Ano',
    type: searchType.text,
    width: 200,
    // fixed: 'left',
  },
  {
    titleId: 'field.month',
    name: 'Mês',
    type: searchType.text,
    width: 200,
    // split: true,
  },
  {
    titleId: 'field.day',
    name: 'Dia',
    type: searchType.text,
    width: 200,
    // split: true,
  },
  {
    titleId: 'field.detailCycle.hourStart',
    name: 'Hora Início',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.detailCycle.hourEnd',
    name: 'Hora Fim',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.shift',
    name: 'Turno',
    type: searchType.text,
    width: 200,
    // split: true,
  },
  {
    titleId: 'field.team',
    name: 'Turma',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.TransportClassification',
    name: 'Classificação Transporte',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.transportFleet',
    name: 'Frota Transporte',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.operator',
    name: 'Operador',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.tag',
    name: 'Tag',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.cargoTag',
    name: 'TagCarga',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.cargoClassification',
    name: 'Classificação Carga',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.cargoFleet',
    name: 'Frota Carga',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.loadOperator',
    name: 'Operador Carga',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.designatedSector',
    name: 'Setor Designado',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.activity',
    name: 'Atividade',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.frontSector',
    name: 'Setor da Frente',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.source',
    name: 'Origem',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.destination',
    name: 'Destino',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.typeActivity',
    name: 'Tipo de Atividade',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.materialSpecification',
    name: 'Especificacao de Material',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.material',
    name: 'Material',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.typeOccurrence',
    name: 'Tipo de Ocorrência',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.timeStartOccurrence',
    name: 'Hora Inicio Ocorrência',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.endTimeOccurrence',
    name: 'Hora Fim Ocorrência',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.weightScale',
    name: 'Peso Balança',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.massProduction',
    name: 'Massa/Produção',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.loadCorrection',
    name: 'Correção Carga',
    type: searchType.text,
    width: 250,
  },
  {
    titleId: 'field.typeInput',
    name: 'Tipo Input',
    type: searchType.text,
    width: 250,
  },
]

export const tabColumnsMap = item => {
  const { HoraInicio } = item

  return {
    ...item,
    // Data: formatDate(item['Data']),
    // DataHoraInicio: formatTime(item['DataHoraInicio']),
    // DataHoraTermino: formatTime(item['DataHoraTermino']),
    // Total: item['Total'].toFixed(2),
  }
}
