# Guia de Desenvolvimento - Report Server

## Visão Geral

Este guia fornece instruções detalhadas para desenvolver relatórios baseados em Report Server no projeto EasyMine Frontend, seguindo os padrões estabelecidos e utilizando os templates disponíveis.

## Estrutura Padrão de um Relatório RS

Todos os relatórios que seguem o padrão RS devem ter a seguinte estrutura:

```
src/pages/{modulo}/reports/RS{NomeDoRelatorio}/
├── index.js                    # Componente principal
├── index.less                  # Estilos específicos (opcional)
├── Settings/
│   ├── Constants.js            # Constantes do relatório
│   └── ImperativeFilters.js    # Configuração dos filtros
├── Context/
│   └── ReportContext.js        # Context Provider
├── components/
│   ├── Container/
│   │   └── index.js           # Container principal
│   └── Header/
│       ├── index.js           # Componente do cabeçalho
│       └── Filters/
│           └── index.js       # Filtros do relatório
└── Data/
    ├── index.js               # Componente de dados
    └── components/
        ├── Container/
        │   └── index.js       # Container dos dados
        └── TableContainer/
            └── index.js       # Container das tabelas
```

## Componentes Obrigatórios

### 1. Settings/Constants.js

Define as constantes básicas do relatório:

```javascript
export const TITLE_ID = 'report.title.{REPORT_NAME}'
export const FILENAME_ID = 'report.title.{REPORT_NAME}'
export const SOURCE_DATA_URL = '/{MODULE_PATH}/{REPORT_NAME}'
export const REPORT_TYPE_ID = '{REPORT_NAME}'
```

### 2. Settings/ImperativeFilters.js

Configura os filtros que o usuário pode aplicar:

```javascript
export const imperativeFiltersSettings = [
  {
    name: 'FilterName',
    initial: null,
    titleId: 'dashboard.filter.filterName',
  },
]
```

### 3. Context/ReportContext.js

Provider que gerencia o estado do relatório:

- Estados de loading
- Dados de busca
- Valores dos filtros
- Função de busca
- Função para obter filtros

### 4. index.js (Componente Principal)

Estrutura principal que combina todos os componentes:

```javascript
import { ReportProvider } from './Context/ReportContext'
import { Header } from './components/Header'
import { Data } from './Data'
import { Title } from '@/components/report/Title'

export default memo(() => {
  return (
    <ReportProvider>
      <Title id={TITLE_ID} />
      <Container>
        <PageHeader>
          <Header />
          <Data />
        </PageHeader>
      </Container>
    </ReportProvider>
  )
})
```

## Passo a Passo para Criar um Novo Relatório

### 1. Preparação

1. Identifique o módulo onde o relatório será criado
2. Defina o nome do relatório (sem espaços, PascalCase)
3. Verifique se o relatório já existe no Report Server

### 2. Copiar Template

```bash
# Para relatório básico
cp -r doc/reportserver/templates/basic-report src/pages/{modulo}/reports/RS{NomeDoRelatorio}

# Para relatório com chat
cp -r doc/reportserver/templates/chat-enabled-report src/pages/{modulo}/reports/RS{NomeDoRelatorio}
```

### 3. Configurar Constantes

Edite `Settings/Constants.js`:

```javascript
export const TITLE_ID = 'report.title.meuRelatorio'
export const FILENAME_ID = 'report.title.meuRelatorio'
export const SOURCE_DATA_URL = '/MeuModulo/MeuRelatorio'
export const REPORT_TYPE_ID = 'MeuRelatorio'
```

### 4. Configurar Filtros

Edite `Settings/ImperativeFilters.js`:

```javascript
export const imperativeFiltersSettings = [
  {
    name: 'EquipmentID',
    initial: null,
    titleId: 'dashboard.filter.equipment',
  },
  {
    name: 'StartDate',
    initial: null,
    titleId: 'dashboard.filter.startDate',
  },
]
```

### 5. Atualizar Context

Edite `Context/ReportContext.js` na função `getFilters()`:

```javascript
function getFilters() {
  const { EquipmentID, StartDate } = imperativeFiltersValues
  return {
    EquipmentID,
    StartDate,
  }
}
```

### 6. Adicionar Rota

Adicione a rota no arquivo de configuração de rotas:

```javascript
{
  path: '/planning/reports/movement-by-stack',
  component: './Planning/reports/RSMovementByStack',
}
```

### 7. Adicionar Tradução

Adicione as traduções necessárias nos arquivos de locale:

```javascript
// locales/pt-BR.js
'report.title.meuRelatorio': 'Meu Relatório',
'dashboard.filter.equipment': 'Equipamento',
```

## Templates Disponíveis

### Basic Report Template

Template padrão com:

- Estrutura básica de filtros
- Componente de dados com ReportServerView
- Layout responsivo
- Estados de loading

### Chat-Enabled Report Template

Template avançado com:

- Todas as funcionalidades do template básico
- Painel de chat lateral
- Integração com LLM (OpenRouter)
- Contexto inteligente dos dados
- Interface conversacional

## Funcionalidades do Template com Chat

### Configuração do Chat

```javascript
// Settings/Constants.js
export const CHAT_CONFIG = {
  enabled: true,
  model: 'gpt-4',
  systemPrompt: 'Prompt personalizado...',
  maxTokens: 1000,
  temperature: 0.7,
}
```

### Hook useLLMIntegration

- Gerencia comunicação com API do LLM
- Prepara contexto dos dados
- Trata erros de rede
- Formata respostas

### Funcionalidades do Chat

- Histórico de conversas
- Contexto dos filtros ativos
- Análise dos dados do relatório
- Interface responsiva
- Limpar conversa

## Boas Práticas

### 1. Nomenclatura

- Prefixo `RS` obrigatório
- PascalCase para nomes
- Nomes descritivos e específicos

### 2. Filtros

- Use nomes claros para os filtros
- Configure valores iniciais apropriados
- Adicione IDs de tradução

### 3. Performance

- Use `memo()` nos componentes
- Implemente debounce para filtros
- Otimize queries do Report Server

### 4. Acessibilidade

- Adicione labels apropriados
- Use componentes Ant Design padrão
- Teste navegação por teclado

### 5. Testes

- Teste todos os filtros
- Verifique responsividade
- Valide dados exportados

## Configuração do LLM (Template com Chat)

### Variáveis de Ambiente

```env
OPENROUTER_API_KEY=sk-or-v1-...
OPENROUTER_BASE_URL=https://openrouter.ai/api/v1
OPENROUTER_APP_NAME=EasyMine
OPENROUTER_REFERER=https://www.easymine.com.br
```

### Personalização do Prompt

```javascript
const systemPrompt = `
Você é um especialista em análise de dados de ${moduleName}.
Analise os dados fornecidos e ajude o usuário a:
- Identificar padrões
- Encontrar anomalias
- Sugerir ações
- Explicar métricas
`
```

## Troubleshooting

### Problemas Comuns

1. **Relatório não carrega**

   - Verifique o SOURCE_DATA_URL
   - Confirme se o relatório existe no Report Server
   - Valide os parâmetros enviados

2. **Filtros não funcionam**

   - Confirme nomes dos filtros no ImperativeFilters
   - Verifique função getFilters() no Context
   - Teste se os filtros existem no Report Server

3. **Chat não responde**

   - Verifique API Key do OpenRouter
   - Confirme configurações de rede
   - Valide formato dos dados enviados

4. **Layout quebrado**
   - Verifique imports dos componentes
   - Confirme estilos CSS
   - Teste em diferentes resoluções

## Exemplos de Uso

Consulte a pasta `doc/reportserver/examples/` para ver implementações completas de relatórios reais.

## Suporte

Para dúvidas específicas sobre desenvolvimento de relatórios, consulte:

- [Documentação da API](./api/)
- [Guia de Migração](./migration-guide.md)
- Equipe de desenvolvimento
