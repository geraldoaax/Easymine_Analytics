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
    titleId: 'field.maintenanceDetails.datetimeStart',
    name: 'DataHoraInicio',
    type: searchType.date,
    width: 180,
    // fixed: 'left',
  },
  {
    titleId: 'field.maintenanceDetails.datetimeEnd',
    name: 'DataHoraTermino',
    type: searchType.date,
    width: 180,
  },
  {
    titleId: 'field.maintenanceDetails.maintenanceHour',
    name: 'HM',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.maintenanceDetails.shift',
    name: 'Turno',
    type: searchType.text,
    width: 100,
  },
  {
    titleId: 'field.maintenanceDetails.class',
    name: 'Turma',
    type: searchType.text,
    width: 100,
  },
  {
    titleId: 'field.maintenanceDetails.tag',
    name: 'Tag',
    type: searchType.text,
    width: 80,
    // split: true,
  },
  {
    titleId: 'field.maintenanceDetails.fleet',
    name: 'Frota',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.maintenanceDetails.marks',
    name: 'Marcas',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.maintenanceDetails.classification',
    name: 'classification',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.maintenanceDetails.occurrence',
    name: 'occurrence',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.maintenanceDetails.detailed',
    name: 'Detalhada',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.maintenanceDetails.initialHourMeter',
    name: 'initialHourMeter',
    type: searchType.text,
    width: 120,
  },
  {
    titleId: 'field.maintenanceDetails.endHourMeter',
    name: 'endHourMeter',
    type: searchType.text,
    width: 120,
  },
  {
    titleId: 'field.maintenanceDetails.order',
    name: 'Ordem',
    type: searchType.text,
    width: 120,
  },
  {
    titleId: 'field.maintenanceDetails.failureClass',
    name: 'failureClass',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.maintenanceDetails.maintenanceItem',
    name: 'maintenanceItem',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.maintenanceDetails.startDateTime',
    name: 'startDateTime',
    type: searchType.text,
    width: 180,
  },
  {
    titleId: 'field.maintenanceDetails.endDateTime',
    name: 'endDateTime',
    type: searchType.text,
    width: 180,
  },
  {
    titleId: 'field.maintenanceDetails.detailedTime',
    name: 'detailedTime',
    type: searchType.text,
    width: 120,
  },
  {
    titleId: 'field.maintenanceDetails.userMaintenance',
    name: 'userMaintenance',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.maintenanceDetails.mechanic',
    name: 'mechanic',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.maintenanceDetails.comments',
    name: 'comments',
    type: searchType.text,
    width: 150,
  },

  {
    titleId: 'field.maintenanceDetails.reason',
    name: 'Motivo',
    type: searchType.text,
    width: 150,
  },
]

export const tabColumnsMap = item => {
  // const { TAG, tipo, EquipamentoSetorDescricao } = item

  return {
    ...item,
    DataHoraInicio: formatDateTime(item['DataHoraInicio']),
    DataHoraTermino: formatDateTime(item['DataHoraTermino']),
    startDateTime: formatDateTime(item['Data/Hora Início']),
    endDateTime: formatDateTime(item['Data/Hora Fim']),
    initialHourMeter: item['Horímetro Inicial'],
    endHourMeter: item['Horímetro Final'],
    maintenanceItem: item['Item de Manutenção'],
    userMaintenance: item['Usuário Manutenção'],
    mechanic: item['Mecânico'],
    comments: item['Observações'],
    failureClass: item['Classe de Falha'],
    detailedTime: item['Tempo detalhado'],
    occurrence: item['Ocorrência'],
    classification: item['Classificação'],
  }
}
