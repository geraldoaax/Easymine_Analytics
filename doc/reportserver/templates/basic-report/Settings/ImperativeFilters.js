// Template para filtros imperativos
// Configure os filtros que seu relatório irá utilizar

export const imperativeFiltersSettings = [
  {
    name: 'ExampleFilterID', // Nome do parâmetro que será enviado para o Report Server
    initial: null, // Valor inicial do filtro
    titleId: 'dashboard.filter.example', // ID da tradução para o título do filtro
  },
  // Adicione mais filtros conforme necessário
  // {
  //   name: 'StartDate',
  //   initial: null,
  //   titleId: 'dashboard.filter.startDate',
  // },
  // {
  //   name: 'EndDate',
  //   initial: null,
  //   titleId: 'dashboard.filter.endDate',
  // },
]

// Exemplos de filtros comuns:
// - Datas: StartDate, EndDate
// - IDs: EquipmentID, AreaID, UserID
// - Status: StatusID, TypeID
// - Filtros customizados específicos do relatório
