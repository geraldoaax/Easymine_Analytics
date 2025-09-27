export const optionalFiltersSettings = [
  {
    name: 'EquipamentoID',
    initial: -1,
    titleId: 'field.equipment',
    filter: (value, item) => value === -1 || item.EquipamentoID === value,
    map: ({ EquipamentoID: value, Tag: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'OperadorID',
    initial: -1,
    titleId: 'field.operator',
    filter: (value, item) => value === -1 || item.OperadorID === value,
    map: ({ OperadorID: value, Operador: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'TurnoID',
    initial: -1,
    titleId: 'field.shift',
    filter: (value, item) => value === -1 || item.TurnoID === value,
    map: ({ TurnoID: value, Turno: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'FrotaID',
    initial: -1,
    titleId: 'field.transportFleet',
    filter: (value, item) => value === -1 || item.FrotaID === value,
    map: ({ FrotaID: value, Frota: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'FrenteID',
    initial: -1,
    titleId: 'field.activity',
    filter: (value, item) => value === -1 || item.FrenteID === value,
    map: ({ FrenteID: value, Frente: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'OrigemID',
    initial: -1,
    titleId: 'field.origin',
    filter: (value, item) => value === -1 || item.OrigemID === value,
    map: ({ OrigemID: value, Origem: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'DestinoID',
    initial: -1,
    titleId: 'field.destination',
    filter: (value, item) => value === -1 || item.DestinoID === value,
    map: ({ DestinoID: value, Destino: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'FrenteTipoID',
    initial: -1,
    titleId: 'field.frontType',
    filter: (value, item) => value === -1 || item.FrenteTipoID === value,
    map: ({ FrenteTipoID: value, FrenteTipo: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'EspecificacaoMaterialID',
    initial: -1,
    titleId: 'field.materialSpecification',
    filter: (value, item) =>
      value === -1 || item.EspecificacaoMaterialID === value,
    map: ({
      EspecificacaoMaterialID: value,
      EspecificacaoMaterial: label,
    }) => ({
      value,
      label,
    }),
  },
  {
    name: 'MaterialID',
    initial: -1,
    titleId: 'field.material',
    filter: (value, item) => value === -1 || item.MaterialID === value,
    map: ({ MaterialID: value, Material: label }) => ({
      value,
      label,
    }),
  },

  {
    name: 'EquipamentoCargaID',
    initial: -1,
    titleId: 'field.equipment.load',
    filter: (value, item) => value === -1 || item.EquipamentoCargaID === value,
    map: ({ EquipamentoCargaID: value, EquipamentoCarga: label }) => ({
      value,
      label,
    }),
  },
  {
    name: 'OperadorCargaID',
    initial: -1,
    titleId: 'field.loadOperator',
    filter: (value, item) => value === -1 || item.OperadorCargaID === value,
    map: ({ OperadorCargaID: value, OperadorCarga: label }) => ({
      value,
      label,
    }),
  },
]

export const optionalFiltersVisible = optionalFiltersSettings.length > 0
