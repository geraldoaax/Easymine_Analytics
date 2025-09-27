# Documentação da API - Report Server

## Endpoints do Report Server

### Base URL

O Report Server utiliza as seguintes URLs base configuradas no `.env`:

```
API_URL_REPORT=http://201.62.56.202:9089/report/
API_URL_REPORT_SERVER=http://201.62.56.202:8088/
```

### Estrutura de Endpoints

#### 1. Obter Dados do Relatório

```
GET {API_URL_REPORT_SERVER}/ReportExecution2005.asmx
```

**Parâmetros:**

- `reportPath`: Caminho do relatório (definido em SOURCE_DATA_URL)
- `parameters`: Objeto com os filtros aplicados
- `format`: Formato de saída (HTML, PDF, Excel, etc.)

**Exemplo de Requisição:**

```javascript
const params = {
  reportPath: '/Planning/MovementByStack',
  parameters: {
    PilhaID: '123',
    StartDate: '2024-01-01',
    EndDate: '2024-01-31',
  },
  format: 'HTML',
}
```

#### 2. Exportar Relatório

```
POST {API_URL_REPORT}/export
```

**Parâmetros:**

- `reportType`: Tipo do relatório (definido em REPORT_TYPE_ID)
- `filters`: Filtros aplicados
- `format`: Formato de exportação ('xlsx', 'pdf', 'csv')

### Formatos de Resposta

#### Dados HTML (Visualização)

```json
{
  "success": true,
  "data": {
    "html": "<table>...</table>",
    "totalRecords": 150,
    "pageSize": 50,
    "currentPage": 1
  }
}
```

#### Dados JSON (Para Chat/LLM)

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "equipment": "CAT 777",
      "production": 1250.5,
      "date": "2024-01-15"
    }
  ],
  "metadata": {
    "totalRecords": 150,
    "columns": ["id", "equipment", "production", "date"]
  }
}
```

## Componente ReportServerView

### Props Principais

```typescript
interface ReportServerViewProps {
  reportPath: string // Caminho do relatório no Report Server
  reportParams: object // Parâmetros/filtros do relatório
  search: number | string // Trigger para nova busca
  isLoading: (loading: boolean) => void // Callback de loading
  onDataLoaded?: (data: any) => void // Callback quando dados carregam
  usePagination?: boolean // Habilita paginação
  pageSize?: number // Tamanho da página (padrão: 50)
  format?: string // Formato de saída ('HTML', 'JSON')
}
```

### Exemplo de Uso

```javascript
<ReportServerView
  reportPath="/Planning/MovementByStack"
  reportParams={{
    PilhaID: '123',
    StartDate: '2024-01-01',
  }}
  search={searchTrigger}
  isLoading={setLoading}
  onDataLoaded={handleDataLoaded}
  usePagination={true}
  pageSize={100}
/>
```

### Estados Internos

O componente gerencia internamente:

- Loading state
- Dados da página atual
- Paginação
- Erros de requisição
- Cache de resultados

## Filtros e Parâmetros

### Tipos de Filtros Suportados

#### 1. Filtros de Data

```javascript
{
  StartDate: '2024-01-01',    // Formato: YYYY-MM-DD
  EndDate: '2024-01-31',      // Formato: YYYY-MM-DD
  DateRange: '2024-01-01,2024-01-31'  // Range separado por vírgula
}
```

#### 2. Filtros de ID

```javascript
{
  EquipmentID: '123',         // ID único
  EquipmentIDs: '123,456,789' // Múltiplos IDs separados por vírgula
}
```

#### 3. Filtros de Texto

```javascript
{
  SearchText: 'termo de busca',
  OperatorName: 'João Silva'
}
```

#### 4. Filtros Booleanos

```javascript
{
  IsActive: true,             // true/false
  ShowDeleted: 'false'        // String 'true'/'false'
}
```

### Validação de Parâmetros

O sistema automaticamente:

- Remove parâmetros nulos/undefined
- Converte datas para formato correto
- Valida tipos de dados
- Aplica encoding para caracteres especiais

```javascript
// Função helper para filtrar parâmetros
const filterParams = params => {
  return _.omitBy(params, _.isNil)
}
```

## Tratamento de Erros

### Códigos de Erro Comuns

| Código | Descrição                | Solução                   |
| ------ | ------------------------ | ------------------------- |
| 404    | Relatório não encontrado | Verificar SOURCE_DATA_URL |
| 400    | Parâmetros inválidos     | Validar filtros enviados  |
| 500    | Erro interno do servidor | Contatar administrador    |
| 401    | Não autorizado           | Verificar autenticação    |

### Exemplo de Tratamento

```javascript
try {
  const data = await fetchReportData(params)
  setReportData(data)
} catch (error) {
  if (error.status === 404) {
    message.error('Relatório não encontrado')
  } else if (error.status === 400) {
    message.error('Filtros inválidos')
  } else {
    message.error('Erro interno do servidor')
  }
}
```

## Performance e Cache

### Cache de Resultados

- Cache automático por 5 minutos
- Baseado na combinação de reportPath + parâmetros
- Limpo automaticamente quando filtros mudam

### Otimizações

1. **Debounce**: Filtros têm debounce de 300ms
2. **Paginação**: Carrega apenas dados visíveis
3. **Lazy Loading**: Componentes carregam sob demanda
4. **Memoização**: Resultados são memoizados

### Configuração de Performance

```javascript
// No Context do relatório
const debouncedSearch = useMemo(() => debounce(Search, 300), [Search])
```

## Integração com Chat/LLM

### Preparação dos Dados

```javascript
// Hook useLLMIntegration
const prepareSystemContext = context => {
  const { reportData, filters } = context

  return {
    reportSummary: {
      totalRecords: reportData.length,
      filters: filters,
      sampleData: reportData.slice(0, 5),
    },
  }
}
```

### Contexto para LLM

```javascript
const contextForLLM = {
  reportType: 'Production Summary',
  activeFilters: {
    equipment: 'CAT 777',
    period: '2024-01',
  },
  dataSample: [{ equipment: 'CAT 777', production: 1250 }],
  insights: ['Top equipment by production', 'Performance trends'],
}
```

## Autenticação

### Headers Obrigatórios

```javascript
const headers = {
  Authorization: `Bearer ${token}`,
  'Content-Type': 'application/json',
  'X-Requested-With': 'XMLHttpRequest',
}
```

### Renovação de Token

O sistema automaticamente renova tokens expirados antes de fazer requisições ao Report Server.

## Monitoramento e Logs

### Logs de Auditoria

Todas as requisições ao Report Server geram logs com:

- Usuário solicitante
- Relatório acessado
- Filtros aplicados
- Timestamp
- IP de origem

### Métricas de Performance

- Tempo de resposta médio
- Taxa de erro por relatório
- Uso de cache
- Picos de utilização

## Exemplos Completos

### Relatório Básico

```javascript
// Configuração completa de um relatório
const ReportExample = () => {
  const { getFilters, searchData, setLoading } = useContext(ReportContext)

  return (
    <ReportServerView
      reportPath="/Operations/ProductionSummary"
      reportParams={filterParams({
        EquipmentID: getFilters().EquipmentID,
        StartDate: getFilters().StartDate,
        EndDate: getFilters().EndDate,
      })}
      search={searchData}
      isLoading={setLoading}
      usePagination={true}
      pageSize={50}
    />
  )
}
```

### Relatório com Chat

```javascript
// Configuração com integração LLM
const ChatEnabledReport = () => {
  const { getFilters, searchData, setLoading, setReportData } = useContext(
    ReportContext
  )

  const handleDataLoaded = data => {
    setReportData(data)
  }

  return (
    <ReportServerView
      reportPath="/Operations/ProductionSummary"
      reportParams={filterParams(getFilters())}
      search={searchData}
      isLoading={setLoading}
      onDataLoaded={handleDataLoaded}
      usePagination={true}
      format="JSON"
    />
  )
}
```
