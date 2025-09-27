import { getLocale } from 'umi'
import { FilterFilled } from '@ant-design/icons'
import { createChooseMenu, searchType } from '@/utils/report/tableUtils'
import TrafficLight from '../../../TrafficLight'

export const tabColumns = [
  {
    titleId: 'productionManagement.column.equipment.type',
    name: 'Classificacao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.Classificacao, b.Classificacao),
  },
  {
    titleId: 'productionManagement.column.equipment.model',
    name: 'Frota',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.Frota, b.Frota),
  },
  {
    titleId: 'productionManagement.column.physical.availability',
    children: [
      {
        titleId: 'productionManagement.column.done',
        name: 'DF_REAL',
        type: searchType.none,
        width: 120,
        sorter: (a, b) => customCompare(a.DF_REAL, b.DF_REAL),
      },
      {
        titleId: 'productionManagement.column.goal',
        name: 'DF_META',
        type: searchType.none,
        width: 120,
        sorter: (a, b) => customCompare(a.DF_META, b.DF_META),
      },
      {
        titleId: 'productionManagement.column.difference',
        name: 'DF_DIF',
        type: searchType.none,
        width: 120,
        sorter: (a, b) => customCompare(a.DF_DIF, b.DF_DIF),
      },
      {
        titleId: 'productionManagement.column.percent.difference',
        name: 'DF_DIF_PERCENT',
        type: searchType.none,
        width: 130,
        sorter: (a, b) => customCompare(a.DF_DIF_PERCENT, b.DF_DIF_PERCENT),
      },
      {
        titleId: 'productionManagement.column.traffic.light',
        name: 'DF_FAROL',
        type: searchType.none,
        width: 100,
        sorter: (a, b) => customCompare(a.DF_FAROL, b.DF_FAROL),
        filters: createChooseMenu(
          ['supplyChecklist.ok', 'supplyChecklist.nok'],
          [1, 0]
        ),
        filterIcon: filtered => (
          <FilterFilled style={{ color: filtered ? '#1890ff' : undefined }} />
        ),
        onFilter: (value, record) => value === record.DF_FAROL,
        render: (_, record) => (
          <TrafficLight goalAchieved={record.DF_FAROL == 1} />
        ),
      },
    ],
  },
  {
    titleId: 'productionManagement.column.physical.use',
    children: [
      {
        titleId: 'productionManagement.column.done',
        name: 'UF_REAL',
        type: searchType.none,
        width: 120,
        sorter: (a, b) => customCompare(a.UD_REAL, b.UD_REAL),
      },
      {
        titleId: 'productionManagement.column.goal',
        name: 'UF_META',
        type: searchType.none,
        width: 120,
        sorter: (a, b) => customCompare(a.UF_META, b.UF_META),
      },
      {
        titleId: 'productionManagement.column.difference',
        name: 'UF_DIF',
        type: searchType.none,
        width: 120,
        sorter: (a, b) => customCompare(a.UF_DIF, b.UF_DIF),
      },
      {
        titleId: 'productionManagement.column.percent.difference',
        name: 'UF_DIF_PERCENT',
        type: searchType.none,
        width: 130,
        sorter: (a, b) => customCompare(a.UF_DIF_PERCENT, b.UF_DIF_PERCENT),
      },
      {
        titleId: 'productionManagement.column.traffic.light',
        name: 'UF_FAROL',
        type: searchType.none,
        width: 100,
        sorter: (a, b) => customCompare(a.UF_FAROL, b.UF_FAROL),
        filters: createChooseMenu(
          ['supplyChecklist.ok', 'supplyChecklist.nok'],
          [1, 0]
        ),
        filterIcon: filtered => (
          <FilterFilled style={{ color: filtered ? '#1890ff' : undefined }} />
        ),
        onFilter: (value, record) => value === record.UF_FAROL,
        render: (_, record) => (
          <TrafficLight goalAchieved={record.UF_FAROL == 1} />
        ),
      },
    ],
  },
  {
    titleId: 'productionManagement.column.productivity',
    children: [
      {
        titleId: 'productionManagement.column.done',
        name: 'PD_REAL',
        type: searchType.none,
        width: 120,
        sorter: (a, b) => customCompare(a.PD_REAL, b.PD_REAL),
      },
      {
        titleId: 'productionManagement.column.goal',
        name: 'PD_META',
        type: searchType.none,
        width: 120,
        sorter: (a, b) => customCompare(a.PD_META, b.PD_META),
      },
      {
        titleId: 'productionManagement.column.difference',
        name: 'PD_DIF',
        type: searchType.none,
        width: 120,
        sorter: (a, b) => customCompare(a.PD_DIF, b.PD_DIF),
      },
      {
        titleId: 'productionManagement.column.percent.difference',
        name: 'PD_DIF_PERCENT',
        type: searchType.none,
        width: 130,
        sorter: (a, b) => customCompare(a.PD_DIF_PERCENT, b.PD_DIF_PERCENT),
      },
      {
        titleId: 'productionManagement.column.traffic.light',
        name: 'PD_FAROL',
        type: searchType.none,
        width: 100,
        sorter: (a, b) => customCompare(a.PD_FAROL, b.PD_FAROL),
        filters: createChooseMenu(
          ['supplyChecklist.ok', 'supplyChecklist.nok'],
          [1, 0]
        ),
        filterIcon: filtered => (
          <FilterFilled style={{ color: filtered ? '#1890ff' : undefined }} />
        ),
        onFilter: (value, record) => value == record.PD_FAROL,
        render: (_, record) => (
          <TrafficLight goalAchieved={record.PD_FAROL == 1} />
        ),
      },
    ],
  },
  {
    titleId: 'productionManagement.column.average.speed',
    name: 'VEL_KmH_REAL',
    type: searchType.none,
    width: 120,
    sorter: (a, b) => customCompare(a.VEL_KmH_REAL, b.VEL_KmH_REAL),
    render: (text, record) => (record.ClassificacaoID == 24 ? text : '-'),
  },
]

export const tabColumnsMap = item => {
  return {
    ...item,
    valorVEL_KmH_REAL: item.VEL_KmH_REAL,

    // valores formatados DF
    DF_REAL: formatNum(item.DF_REAL),
    DF_META: formatNum(item.DF_META),
    DF_DIF: formatNum(item.DF_DIF),
    DF_DIF_PERCENT: formatNum(item.DF_DIF_PERCENT),
    // valores formatados UF
    UF_REAL: formatNum(item.UF_REAL),
    UF_META: formatNum(item.UF_META),
    UF_DIF: formatNum(item.UF_DIF),
    UF_DIF_PERCENT: formatNum(item.UF_DIF_PERCENT),
    // valores formatados PD
    PD_REAL: formatNum(item.PD_REAL),
    PD_META: formatNum(item.PD_META),
    PD_DIF: formatNum(item.PD_DIF),
    PD_DIF_PERCENT: formatNum(item.PD_DIF_PERCENT),

    VEL_KmH_REAL: formatNum(item.VEL_KmH_REAL),
  }
}

export function customCompare(a, b) {
  return String(a)
    .toLowerCase()
    .localeCompare(String(b).toLowerCase(), getLocale(), { numeric: true })
}

export function formatNum(num) {
  return Intl.NumberFormat(getLocale(), {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(num)
}
