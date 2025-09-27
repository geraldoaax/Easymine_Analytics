import { getLocale } from 'umi'
import { searchType } from '@/utils/report/tableUtils'
import { ReportContext } from '../Context/ReportContext'

export const tabColumns = [
  {
    titleId: 'field.source',
    name: 'Origem',
    type: searchType.text,
    width: 250,
    sorter: (a, b) => customCompare(a.Origem, b.Origem),
  },
  {
    titleId: 'field.destiny',
    name: 'Destino',
    type: searchType.text,
    width: 250,
    sorter: (a, b) => customCompare(a.Destino, b.Destino),
  },
  {
    titleId: 'field.fire.plan',
    name: 'Fogo',
    type: searchType.text,
    width: 250,
    sorter: (a, b) => customCompare(a.Fogo, b.Fogo),
  },
  {
    titleId: 'field.lavra.cut',
    name: 'CorteFrenteLavra',
    type: searchType.text,
    width: 250,
    sorter: (a, b) => customCompare(a.CorteFrenteLavra, b.CorteFrenteLavra),
  },
  {
    titleId: 'field.massa',
    name: 'Massa',
    type: searchType.text,
    sorter: (a, b) => a.Massa - b.Massa,
  },
]

export const tabColumnsMap = item => {
  const { Fogo } = item;

  return {
    ...item,
    Fogo: [undefined, null, ''].includes(Fogo) ? '-' : Fogo,
  }
}

export function customCompare(a, b) {
  return (a.toLowerCase()).localeCompare(b.toLowerCase(), getLocale(), { numeric: true })
}
