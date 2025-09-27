import { getLocale } from 'umi'
import { FilterFilled } from '@ant-design/icons'
import { createChooseMenu, searchType } from '@/utils/report/tableUtils'
import TrafficLight from '../../../TrafficLight'

export const tabColumns = [
  {
    titleId: 'field.center.cost.classification',
    name: 'CentroCustoClassificacao',
    type: searchType.text,
    sorter: (a, b) =>
      customCompare(a.CentroCustoClassificacao, b.CentroCustoClassificacao),
  },
  {
    titleId: 'field.material',
    name: 'TipoMaterial',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.TipoMaterial, b.TipoMaterial),
  },
  {
    titleId: 'productionManagement.column.period',
    children: [
      {
        titleId: 'productionManagement.column.done',
        name: 'periodoRealizado',
        type: searchType.text,
        width: 130,
        sorter: (a, b) => customCompare(a.periodoRealizado, b.periodoRealizado),
      },
      {
        titleId: 'productionManagement.column.goal',
        name: 'periodoMeta',
        type: searchType.text,
        width: 130,
        sorter: (a, b) => customCompare(a.periodoMeta, b.periodoMeta),
      },
      {
        titleId: 'productionManagement.column.difference',
        name: 'periodoDiferenca',
        type: searchType.text,
        width: 130,
        sorter: (a, b) => customCompare(a.periodoDiferenca, b.periodoDiferenca),
      },
      {
        titleId: 'productionManagement.column.percent.difference',
        name: 'periodoDiferencaPercent',
        type: searchType.text,
        width: 130,
        sorter: (a, b) =>
          customCompare(a.periodoDiferencaPercent, b.periodoDiferencaPercent),
      },
      {
        titleId: 'productionManagement.column.traffic.light',
        name: 'periodoFarol',
        type: searchType.none,
        width: 100,
        sorter: (a, b) => customCompare(a.periodoDiferenca, b.periodoDiferenca),
        filters: createChooseMenu(
          ['supplyChecklist.ok', 'supplyChecklist.nok'],
          [1, 0]
        ),
        filterIcon: filtered => (
          <FilterFilled style={{ color: filtered ? '#1890ff' : undefined }} />
        ),
        onFilter: (value, record) =>
          value === 1 && record.valorPeriodoDiferenca >= 0
            ? true
            : value === 0 && record.valorPeriodoDiferenca < 0
            ? true
            : false,
        render: (_, record) =>
          record.periodoMeta == '-' ? (
            <>-</>
          ) : (
            <TrafficLight goalAchieved={record.valorPeriodoDiferenca >= 0} />
          ),
      },
    ],
  },
  {
    titleId: 'productionManagement.column.accumulated',
    children: [
      {
        titleId: 'productionManagement.column.done',
        name: 'acumuladoRealizado',
        type: searchType.text,
        width: 130,
        sorter: (a, b) =>
          customCompare(a.acumuladoRealizado, b.acumuladoRealizado),
      },
      {
        titleId: 'productionManagement.column.goal',
        name: 'acumuladoMeta',
        type: searchType.text,
        width: 130,
        sorter: (a, b) => customCompare(a.acumuladoMeta, b.acumuladoMeta),
      },
      {
        titleId: 'productionManagement.column.difference',
        name: 'acumuladoDiferenca',
        type: searchType.text,
        width: 130,
        sorter: (a, b) =>
          customCompare(a.acumuladoDiferenca, b.acumuladoDiferenca),
      },
      {
        titleId: 'productionManagement.column.percent.difference',
        name: 'acumuladoDiferencaPercent',
        type: searchType.text,
        width: 130,
        sorter: (a, b) =>
          customCompare(
            a.acumuladoDiferencaPercent,
            b.acumuladoDiferencaPercent
          ),
      },
      {
        titleId: 'productionManagement.column.traffic.light',
        name: 'acumuladoFarol',
        type: searchType.none,
        width: 100,
        sorter: (a, b) =>
          customCompare(a.acumuladoDiferenca, b.acumuladoDiferenca),
        filters: createChooseMenu(
          ['supplyChecklist.ok', 'supplyChecklist.nok'],
          [1, 0]
        ),
        filterIcon: filtered => (
          <FilterFilled style={{ color: filtered ? '#1890ff' : undefined }} />
        ),
        onFilter: (value, record) =>
          value === 1 && record.valorAcumuladoDiferenca >= 0
            ? true
            : value == 0 && record.valorAcumuladoDiferenca < 0
            ? true
            : false,
        render: (_, record) =>
          record.acumuladoMeta == '-' ? (
            <>-</>
          ) : (
            <TrafficLight goalAchieved={record.valorAcumuladoDiferenca >= 0} />
          ),
      },
    ],
  },
  {
    titleId: 'productionManagement.column.month',
    children: [
      {
        titleId: 'productionManagement.column.done',
        name: 'mesRealizado',
        type: searchType.text,
        width: 130,
        sorter: (a, b) => customCompare(a.mesRealizado, b.mesRealizado),
      },
      {
        titleId: 'productionManagement.column.goal',
        name: 'mesMeta',
        type: searchType.text,
        width: 130,
        sorter: (a, b) => customCompare(a.mesMeta, b.mesMeta),
      },
      {
        titleId: 'productionManagement.column.difference',
        name: 'mesDiferenca',
        type: searchType.text,
        width: 130,
        sorter: (a, b) => customCompare(a.mesDiferenca, b.mesDiferenca),
      },
      {
        titleId: 'productionManagement.column.percent.difference',
        name: 'mesDiferencaPercent',
        type: searchType.text,
        width: 130,
        sorter: (a, b) =>
          customCompare(a.mesDiferencaPercent, b.mesDiferencaPercent),
      },
      {
        titleId: 'productionManagement.column.traffic.light',
        name: 'mesFarol',
        type: searchType.none,
        width: 100,
        sorter: (a, b) => customCompare(a.mesDiferenca, b.mesDiferenca),
        filters: createChooseMenu(
          ['supplyChecklist.ok', 'supplyChecklist.nok'],
          [1, 0]
        ),
        filterIcon: filtered => (
          <FilterFilled style={{ color: filtered ? '#1890ff' : undefined }} />
        ),
        onFilter: (value, record) =>
          value == 1 && record.valorMesDiferenca >= 0
            ? true
            : value == 0 && record.valorMesDiferenca < 0
            ? true
            : false,
        render: (_, record) =>
          record.mesMeta == '-' ? (
            <>-</>
          ) : (
            <TrafficLight goalAchieved={record.valorMesDiferenca >= 0} />
          ),
      },
    ],
  },
  {
    titleId: 'productionManagement.column.dmt',
    name: 'DMT',
    type: searchType.text,
    width: 120,
    sorter: (a, b) => customCompare(a.DMT, b.DMT),
  },
]

export const tabColumnsMap = item => {
  return {
    ...item,
    // valores originais PERÍODO
    valorPeriodoRealizado: item.periodoRealizado,
    valorPeriodoMeta: item.periodoMeta,
    valorPeriodoDiferenca: item.periodoDiferenca,
    valorPeriodoDiferencaPercent: item.periodoDiferencaPercent,
    // valores originais ACUMULADO
    valorAcumuladoRealizado: item.acumuladoRealizado,
    valorAcumuladoMeta: item.acumuladoMeta,
    valorAcumuladoDiferenca: item.acumuladoDiferenca,
    valorAcumuladoDiferencaPercent: item.acumuladoDiferencaPercent,
    // valores originais MÊS
    valorMesRealizado: item.mesRealizado,
    valorMesMeta: item.mesMeta,
    valorMesDiferenca: item.mesDiferenca,
    valorMesDiferencaPercent: item.mesDiferencaPercent,

    valorDMT: item.DMT,

    // valores formatados PERÍODO
    periodoRealizado: formatNum(item.periodoRealizado),
    periodoMeta: item.periodoMeta == '-' ? '-' : formatNum(item.periodoMeta),
    periodoDiferenca:
      item.periodoMeta == '-' ? '-' : formatNum(item.periodoDiferenca),
    periodoDiferencaPercent:
      item.periodoMeta == '-' ? '-' : formatNum(item.periodoDiferencaPercent),
    // valores formatados ACUMULADO
    acumuladoRealizado: formatNum(item.acumuladoRealizado),
    acumuladoMeta:
      item.acumuladoMeta == '-' ? '-' : formatNum(item.acumuladoMeta),
    acumuladoDiferenca:
      item.acumuladoMeta == '-' ? '-' : formatNum(item.acumuladoDiferenca),
    acumuladoDiferencaPercent:
      item.acumuladoMeta == '-'
        ? '-'
        : formatNum(item.acumuladoDiferencaPercent),
    // valores formatados MÊS
    mesRealizado: formatNum(item.mesRealizado),
    mesMeta: item.mesMeta == '-' ? '-' : formatNum(item.mesMeta),
    mesDiferenca: item.mesMeta == '-' ? '-' : formatNum(item.mesDiferenca),
    mesDiferencaPercent:
      item.mesMeta == '-' ? '-' : formatNum(item.mesDiferencaPercent),

    DMT: formatNum(item.DMT),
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
