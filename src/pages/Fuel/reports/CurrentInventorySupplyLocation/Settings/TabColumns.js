import {
  formatDateTimeFuel,
  searchType,
} from '@/utils/report/tableUtils'
import { getLocale } from 'umi'

export const tabColumns = [
  {
    titleId: 'field.supply.point',
    name: 'LocaldeAbastecimento',
    type: searchType.text,
    fixed: 'left',
    sorter: (a, b) => customCompare(a.LocaldeAbastecimento, b.LocaldeAbastecimento),
  },
  {
    titleId: 'field.tank',
    name: 'Tanque',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.Tanque, b.Tanque),
  },
  {
    titleId: 'field.compartment',
    name: 'Compartimento',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.Compartimento, b.Compartimento),
  },
  {
    titleId: 'field.material.type',
    name: 'TipodeMaterial',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.TipodeMaterial, b.TipodeMaterial),
  },
  {
    titleId: 'field.material',
    name: 'Material',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.Material, b.Material),
  },
  {
    titleId: 'field.quantity',
    name: 'Quantidade',
    type: searchType.text,
    sorter: (a, b) => a.Quantidade - b.Quantidade,
  },
  {
    titleId: 'field.unit.measurement',
    name: 'UnidadedeMedida',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.UnidadedeMedida, b.UnidadedeMedida),
  },
  {
    titleId: 'field.last.update',
    name: 'UltimaAtualizacao',
    type: searchType.date,
    width: 150,
    sorter: (a, b) => customCompare(a.UltimaAtualizacao, b.UltimaAtualizacao),
  },
  {
    titleId: 'field.user.updated',
    name: 'UsuarioAtualizacao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.UsuarioAtualizacao, b.UsuarioAtualizacao),
  },

]

export const tabColumnsMap = item => {
  return {
    ...item,
    UltimaAtualizacao: formatDateTimeFuel(item.UltimaAtualizacao),
  }
}

function customCompare(a, b) {
  return (a.toLowerCase()).localeCompare(b.toLowerCase(), getLocale(), { numeric: true })
}
