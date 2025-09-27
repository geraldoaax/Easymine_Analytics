import {
  formatDateTimeFuel,
  formatDate,
  searchType,
} from '@/utils/report/tableUtils'
import { getLocale } from 'umi'

export const tabColumns = [
  {
    titleId: 'field.movement.type',
    name: 'MovimentacaoDescricao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.MovimentacaoDescricao, b.MovimentacaoDescricao),
  },
  {
    titleId: 'field.movement.date',
    name: 'MovimentacaoData',
    type: searchType.date3,
    sorter: (a, b) => customCompare(a.MovimentacaoData, b.MovimentacaoData),
  },
  {
    titleId: 'field.note.number',
    name: 'NumeroNota',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.NumeroNota, b.NumeroNota),
  },
  {
    titleId: 'field.note.serie',
    name: 'SerieNota',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.SerieNota, b.SerieNota),
  },
  {
    titleId: 'field.supplier',
    name: 'FornecedorDescricao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.FornecedorDescricao, b.FornecedorDescricao),
  },
  {
    titleId: 'field.supply.point',
    name: 'TanqueLocalDescricao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.TanqueLocalDescricao, b.TanqueLocalDescricao),
  },
  {
    titleId: 'field.tag',
    name: 'EquipamentoTag',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.EquipamentoTag, b.EquipamentoTag),
  },
  {
    titleId: 'field.hourmeter',
    name: 'Horimetro',
    type: searchType.text,
    width: 150,
    sorter: (a, b) => a.Horimetro - b.Horimetro,
  },
  {
    titleId: 'field.odometer',
    name: 'Odometro',
    type: searchType.text,
    sorter: (a, b) => a.Odometro - b.Odometro,
  },
  {
    titleId: 'field.observation',
    name: 'Observacao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.Observacao, b.Observacao),
  },
  {
    titleId: 'field.tank',
    name: 'TanqueDescricao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.TanqueDescricao, b.TanqueDescricao),
  },
  {
    titleId: 'field.compartment',
    name: 'CompartimentoDescricao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.CompartimentoDescricao, b.CompartimentoDescricao),
  },
  {
    titleId: 'field.material.type',
    name: 'MaterialTipoDescricao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.MaterialTipoDescricao, b.MaterialTipoDescricao),
  },
  {
    titleId: 'field.material',
    name: 'MaterialDescricao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.MaterialDescricao, b.MaterialDescricao),
  },
  {
    titleId: 'field.quantity',
    name: 'Quantidade',
    type: searchType.text,
    sorter: (a, b) => a.Quantidade - b.Quantidade,
  },
  {
    titleId: 'field.unit.measurement',
    name: 'UnidadeMedida',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.UnidadeMedida, b.UnidadeMedida),
  },
  {
    titleId: 'field.initial.closing.bomb',
    name: 'EncerranteInicialBomba',
    type: searchType.text,
    sorter: (a, b) => a.EncerranteInicialBomba - b.EncerranteInicialBomba,
  },
  {
    titleId: 'field.closing.final.bomb',
    name: 'EncerranteFinalBomba',
    type: searchType.text,
    sorter: (a, b) => a.EncerranteFinalBomba - b.EncerranteFinalBomba,
  },
  {
    titleId: 'field.date.register',
    name: 'DataCadastro',
    type: searchType.date,
    sorter: (a, b) => customCompare(a.DataCadastro, b.DataCadastro),
  },
  {
    titleId: 'field.user.register',
    name: 'UsuarioCadastroNome',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.UsuarioCadastroNome, b.UsuarioCadastroNome),
  },
]

export const tabColumnsMap = item => {
  const {
    EquipamentoTag,
    FornecedorDescricao,
    DataCadastro,
    MovimentacaoData,
    Horimetro,
    Odometro,
    EncerranteInicialBomba,
    EncerranteFinalBomba,
  } = item;
  return {
    ...item,
    EquipamentoTag: EquipamentoTag === "" ? '-' : EquipamentoTag,
    FornecedorDescricao: FornecedorDescricao === "" ? '-' : FornecedorDescricao,
    Horimetro: Horimetro ?? '-',
    Odometro: Odometro ?? '-',
    EncerranteInicialBomba: EncerranteInicialBomba ?? '-',
    EncerranteFinalBomba: EncerranteFinalBomba ?? '-',
    DataCadastro: formatDateTimeFuel(DataCadastro),
    MovimentacaoData: formatDate(MovimentacaoData),
  }
}

function customCompare(a, b) {
  return (a.toLowerCase()).localeCompare(b.toLowerCase(), getLocale(), { numeric: true })
}
