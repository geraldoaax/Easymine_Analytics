import { getLocale } from 'umi'
import { searchType } from '@/utils/report/tableUtils'

export const tabColumns = [
  {
    titleId: 'field.center.cost.classification',
    name: 'CentroCustoClassificacao',
    type: searchType.text,
    sorter: (a, b) =>
      customCompare(a.CentroCustoClassificacao, b.CentroCustoClassificacao),
  },
  {
    titleId: 'productionManagement.column.accomplished',
    name: 'Realizado',
    type: searchType.text,
    width: 120,
    sorter: (a, b) => customCompare(a.Realizado, b.Realizado),
  },
  {
    titleId: 'productionManagement.column.dmt',
    name: 'DMT',
    type: searchType.text,
    width: 120,
    sorter: (a, b) => customCompare(a.DMT, b.DMT),
  },
  {
    titleId: 'field.travels',
    name: 'Viagens',
    type: searchType.text,
    width: 120,
    sorter: (a, b) => a.Viagens - b.Viagens,
  },
]

export const tabColumnsMap = item => {
  return {
    ...item,
    valorRealizado: item.Realizado,
    Realizado: formatNum(item.Realizado),
    valorDMT: item.DMT,
    DMT: formatNum(item.DMT),
  }
}

export function customCompare(a, b) {
  return a
    .toLowerCase()
    .localeCompare(b.toLowerCase(), getLocale(), { numeric: true })
}

export function formatNum(num) {
  return Intl.NumberFormat(getLocale(), {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(num)
}
