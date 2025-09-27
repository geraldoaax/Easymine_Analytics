// Template para filtros imperativos do relatório com Chat/LLM
export const imperativeFiltersSettings = [
  {
    name: 'ExampleFilterID',
    initial: null,
    titleId: 'dashboard.filter.example',
  },
  // Adicione mais filtros conforme necessário
]

// Configuração de filtros específicos para o contexto do chat
export const chatContextFilters = [
  'ExampleFilterID',
  // Adicione outros filtros que devem ser considerados no contexto do chat
]

// Mapeamento de filtros para linguagem natural (para o LLM)
export const filterDescriptions = {
  ExampleFilterID: 'filtro de exemplo',
  // Adicione descrições em linguagem natural para outros filtros
}
