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
    titleId: 'field.mtbfMttrReport.tag',
    name: 'TAG',
    type: searchType.text,
    width: 100,
    fixed: 'left',
  },
  {
    titleId: 'field.mtbfMttrReport.classification',
    name: 'classificacao',
    type: searchType.text,
    width: 200,
  },
  {
    titleId: 'field.mtbfMttrReport.type',
    name: 'tipo',
    type: searchType.text,
    width: 150,
  },
  {
    titleId: 'field.mtbfMttrReport.hourHC',
    name: 'horasHC',
    type: searchType.number,
    width: 100,
  },
  {
    titleId: 'field.mtbfMttrReport.hour',
    name: 'horasHT',
    type: searchType.number,
    width: 100,
  },
  {
    titleId: 'field.mtbfMttrReport.hourHMC',
    name: 'horasHMC',
    type: searchType.number,
    width: 100,
    // split: true,
  },
  {
    titleId: 'field.mtbfMttrReport.quantityHMC',
    name: 'qtdHMC',
    type: searchType.number,
    width: 150,
  },
  {
    titleId: 'field.mtbfMttrReport.mtbf',
    name: 'MTBF',
    type: searchType.number,
    width: 100,
  },
  {
    titleId: 'field.mtbfMttrReport.mttr',
    name: 'MTTR',
    type: searchType.number,
    width: 100,
  },
  {
    titleId: 'field.mtbfMttrReport.equipmentSectorAcronym',
    name: 'EquipamentoSetorSigla',
    type: searchType.text,
    width: 100,
  },
  {
    titleId: 'field.mtbfMttrReport.equipmentSectorDescription',
    name: 'EquipamentoSetorDescricao',
    type: searchType.text,
    width: 150,
  },
]

export const tabColumnsMap = item => {
  const { TAG, tipo, EquipamentoSetorDescricao } = item

  return {
    ...item,
    TAG,
    tipo,
    EquipamentoSetorDescricao,
  }
}
