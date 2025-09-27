import {
  formatDate,
  formatDateTimeFuel,
  searchType,
} from '@/utils/report/tableUtils'
import { getLocale } from 'umi'

export const tabColumns = [
  {
    titleId: 'field.id',
    name: 'MaterialSaidaID',
    type: searchType.text,
    width: 80,
    fixed: 'left',
    sorter: (a, b) => a.MaterialSaidaID - b.MaterialSaidaID,
  },
  {
    titleId: 'field.movement.type',
    name: 'MovimentacaoDescricao',
    type: searchType.text,
    width: 250,
    sorter: (a, b) => customCompare(a.MovimentacaoDescricao, b.MovimentacaoDescricao),
  },
  {
    titleId: 'field.movement.date',
    name: 'DataSaida',
    type: searchType.date3,
    sorter: (a, b) => customCompare(a.DataSaida, b.DataSaida),
  },
  {
    titleId: 'field.tank',
    name: 'TanqueDesricao',
    type: searchType.text,
    width: 200,
    sorter: (a, b) => customCompare(a.TanqueDesricao, b.TanqueDesricao),
  },
  {
    titleId: 'field.compartment',
    name: 'CompartimentoDescricao',
    type: searchType.text,
    width: 150,
    sorter: (a, b) => customCompare(a.CompartimentoDescricao, b.CompartimentoDescricao),
  },
  {
    titleId: 'field.material.type',
    name: 'MaterialTipoDescricao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.MaterialTipoDescricao, b.MaterialTipoDescricao),
    width: 150,
  },
  {
    titleId: 'field.material',
    name: 'MaterialDescricao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.MaterialDescricao, b.MaterialDescricao),
    width: 150,
  },
  {
    titleId: 'field.quantity',
    name: 'Quantidade',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.Quantidade, b.Quantidade),
    width: 150,
  },
  {
    titleId: 'field.initial.closing.bomb',
    name: 'EncerranteInicialBomba',
    type: searchType.text,
    sorter: (a, b) => a.EncerranteInicialBomba - b.EncerranteInicialBomba,
    width: 150,
  },
  {
    titleId: 'field.closing.final.bomb',
    name: 'EncerranteFinalBomba',
    type: searchType.text,
    sorter: (a, b) => a.EncerranteFinalBomba - b.EncerranteFinalBomba,
    width: 150,
  },
  {
    titleId: 'field.tag',
    name: 'Tag',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.Tag, b.Tag),
    width: 150,
  },
  {
    titleId: 'field.owner',
    name: 'ProprietarioDescricao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.ProprietarioDescricao, b.ProprietarioDescricao),
    width: 150,
  },
  {
    titleId: 'field.hourmeter',
    name: 'Horimetro',
    type: searchType.text,
    sorter: (a, b) => a.Horimetro - b.Horimetro,
    width: 150,
  },
  {
    titleId: 'field.odometer',
    name: 'Odometro',
    type: searchType.text,
    sorter: (a, b) => a.Odometro - b.Odometro,
    width: 150,
  },
  {
    titleId: 'field.observation',
    name: 'Observacao',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.Observacao, b.Observacao),
    width: 150,
  },
  {
    titleId: 'field.date.registration',
    name: 'DataCadastro',
    type: searchType.date,
    sorter: (a, b) => customCompare(a.DataCadastro, b.DataCadastro),
    width: 150,
  },
  {
    titleId: 'field.user.supply',
    name: 'UsuarioAbastecimento',
    type: searchType.text,
    sorter: (a, b) => customCompare(a.UsuarioAbastecimento, b.UsuarioAbastecimento),
    width: 150,
  },
]

export const tabColumnsMap = item => {
  const {
    DataSaida,
    DataCadastro,
    Quantidade,
  } = item
  const quantity = parseFloat(Quantidade).toFixed(2)
  return {
    ...item,
    Quantidade: String(quantity).replace('.', ','),
    DataSaida: formatDate(DataSaida),
    DataCadastro: formatDateTimeFuel(DataCadastro),
  }
}

function customCompare(a, b) {
  return (a.toLowerCase()).localeCompare(b.toLowerCase(), getLocale(), { numeric: true })
}
