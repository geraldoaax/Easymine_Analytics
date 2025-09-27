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
    titleId: 'field.maintenance.ID',
    name: 'Manutenção',
    type: searchType.text,
    width: 200,
    fixed: 'left',
  },
  {
    titleId: 'field.maintenance.dateTimeSchedule',
    name: 'DataHoraDaProgramacao',
    type: searchType.date,
    width: 200,
  },
  {
    titleId: 'field.maintenance.programmer',
    name: 'Programador',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.maintenance.equipment',
    name: 'Equipamento',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.maintenance.description',
    name: 'Descrição',
    type: searchType.text,
  },
  {
    titleId: 'field.maintenance.descriptionService',
    name: 'Descrições dos Serviços',
    type: searchType.text,
    // split: true,
  },
  {
    titleId: 'field.maintenance.dateTimeStartScheduled',
    name: 'DataHoraInicioProgramada',
    type: searchType.date,
    // split: true,
  },
  {
    titleId: 'field.maintenance.dateTimeEndScheduled',
    name: 'DataHoraFimProgramada',
    type: searchType.date,
    // split: true,
  },
  {
    titleId: 'field.maintenance.numberOrders',
    name: 'Número da Ordem',
    type: searchType.text,
  },
  // {
  //   titleId: 'field.schedule',
  //   name: 'Programado',
  //   type: searchType.none,
  //   filters: createChooseMenu(['expressions.recused', 'expressions.scheduled']),
  // },
  {
    titleId: 'field.maintenance.dateTimeStartExecution',
    name: 'DataHoraInicioExecucao',
    type: searchType.date,
    // split: true,
  },
  {
    titleId: 'field.maintenance.dateTimeEndExecution',
    name: 'DataHoraFimExecucao',
    type: searchType.date,
    // split: true,
  },
  {
    titleId: 'field.maintenance.status',
    name: 'Status',
    type: searchType.text,
  },
]

export const tabColumnsMap = item => {
  const { Equipamento, Programador, Status } = item

  return {
    ...item,
    DataHoraDaProgramacao: formatDateTime(item['Data/Hora da Programação']),
    DataHoraInicioProgramada: formatDateTime(
      item['Data/Hora Inicio Programada']
    ),
    DataHoraFimProgramada: formatDateTime(item['Data/Hora Fim Programada']),
    DataHoraInicioExecucao: formatDateTime(item['Data/Hora Inicio Execução']),
    DataHoraFimExecucao: formatDateTime(item['Data/Hora Fim Execução']),
    Programador,
    Equipamento,
  }
}
