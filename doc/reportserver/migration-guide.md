# Guia de Migração - Report Server

## Visão Geral

Este guia orienta a migração de relatórios existentes para o padrão RS ou atualização de relatórios RS antigos para usar os novos templates.

## Cenários de Migração

### 1. Migrar Relatório Legado para Padrão RS

Se você tem um relatório que não segue o padrão RS:

#### Antes da Migração

```
src/pages/Planning/reports/MovementReport/
├── index.js
├── components/
└── services/
```

#### Após a Migração

```
src/pages/Planning/reports/RSMovementReport/
├── index.js
├── Settings/
├── Context/
├── components/
└── Data/
```

#### Passos da Migração

1. **Analise o relatório existente**

   - Identifique filtros utilizados
   - Mapeie como os dados são obtidos
   - Verifique dependências

2. **Crie nova estrutura RS**

   ```bash
   cp -r doc/reportserver/templates/basic-report src/pages/Planning/reports/RSMovementReport
   ```

3. **Migre as constantes**

   ```javascript
   // Antes (no componente)
   const reportPath = '/Planning/MovementReport'
   const reportTitle = 'Relatório de Movimentação'

   // Depois (Settings/Constants.js)
   export const SOURCE_DATA_URL = '/Planning/MovementReport'
   export const TITLE_ID = 'report.title.movementReport'
   ```

4. **Migre os filtros**

   ```javascript
   // Antes (useState/useEffect)
   const [equipmentFilter, setEquipmentFilter] = useState(null)
   const [dateFilter, setDateFilter] = useState(null)

   // Depois (Settings/ImperativeFilters.js)
   export const imperativeFiltersSettings = [
     {
       name: 'EquipmentID',
       initial: null,
       titleId: 'dashboard.filter.equipment',
     },
     { name: 'DateFilter', initial: null, titleId: 'dashboard.filter.date' },
   ]
   ```

5. **Migre o contexto**

   - Mova lógica de estado para `ReportContext.js`
   - Utilize o hook `useImperativeFilter`
   - Configure função `getFilters()`

6. **Atualize componentes**
   - Substitua lógica custom por `ReportServerView`
   - Use contexto para acessar filtros
   - Mantenha estilos específicos

### 2. Atualizar Relatório RS Existente

Para relatórios que já seguem o padrão RS mas precisam de atualizações:

#### Adicionar Funcionalidade de Chat

1. **Backup do relatório atual**

   ```bash
   cp -r src/pages/Planning/reports/RSMovementByStack src/pages/Planning/reports/RSMovementByStack.backup
   ```

2. **Copie componentes do template com chat**

   ```bash
   cp doc/reportserver/templates/chat-enabled-report/components/ChatPanel src/pages/Planning/reports/RSMovementByStack/components/
   cp doc/reportserver/templates/chat-enabled-report/hooks src/pages/Planning/reports/RSMovementByStack/
   ```

3. **Atualize o Context**

   - Adicione estados do chat
   - Implemente funções de chat
   - Configure integração LLM

4. **Atualize o componente principal**
   - Adicione layout com Sider
   - Inclua ChatPanel
   - Configure toggle do chat

#### Atualizar Filtros

1. **Adicionar novo filtro**

   ```javascript
   // Settings/ImperativeFilters.js
   export const imperativeFiltersSettings = [
     // ... filtros existentes
     {
       name: 'NovoFiltro',
       initial: null,
       titleId: 'dashboard.filter.novoFiltro',
     },
   ]
   ```

2. **Atualizar Context**

   ```javascript
   // Context/ReportContext.js
   function getFilters() {
     const { ExistingFilter, NovoFiltro } = imperativeFiltersValues
     return {
       ExistingFilter,
       NovoFiltro, // Adicionar aqui
     }
   }
   ```

3. **Adicionar tradução**
   ```javascript
   // locales/pt-BR.js
   'dashboard.filter.novoFiltro': 'Novo Filtro',
   ```

### 3. Migração de Estilos

#### Migrar CSS para Styled Components

Antes:

```css
/* index.less */
.report-container {
  padding: 16px;
  background: white;
}

.report-table {
  margin-top: 16px;
}
```

Depois:

```javascript
// components/Container/index.js
import styled from 'styled-components'

export const Container = styled.div`
  padding: 16px;
  background: white;

  .report-table {
    margin-top: 16px;
  }
`
```

### 4. Migração de Lógica de Negócio

#### Antes (lógica no componente)

```javascript
// index.js
const [data, setData] = useState([])
const [loading, setLoading] = useState(false)

const fetchData = async () => {
  setLoading(true)
  try {
    const response = await api.get('/report-data', { params: filters })
    setData(response.data)
  } catch (error) {
    console.error(error)
  } finally {
    setLoading(false)
  }
}

useEffect(() => {
  fetchData()
}, [filters])
```

#### Depois (usando ReportServerView)

```javascript
// Data/index.js
<ReportServerView
  reportPath={SOURCE_DATA_URL}
  reportParams={filterParams(getFilters())}
  search={searchData}
  isLoading={load => setLoading(load)}
  usePagination
/>
```

## Checklist de Migração

### Pré-Migração

- [ ] Backup do relatório existente
- [ ] Documentar filtros atuais
- [ ] Identificar dependências
- [ ] Testar funcionalidade atual

### Durante a Migração

- [ ] Copiar template apropriado
- [ ] Configurar constantes
- [ ] Migrar filtros
- [ ] Atualizar contexto
- [ ] Adaptar componentes
- [ ] Migrar estilos
- [ ] Configurar rotas

### Pós-Migração

- [ ] Testar todos os filtros
- [ ] Verificar exportação de dados
- [ ] Validar responsividade
- [ ] Testar em diferentes navegadores
- [ ] Atualizar documentação
- [ ] Treinar usuários (se necessário)

## Problemas Comuns na Migração

### 1. Filtros não funcionam após migração

**Causa**: Nomes de filtros diferentes entre antigo e novo
**Solução**: Verificar mapeamento correto no `getFilters()`

### 2. Dados não carregam

**Causa**: URL do Report Server incorreta
**Solução**: Validar `SOURCE_DATA_URL` nas constantes

### 3. Layout quebrado

**Causa**: Conflito de estilos ou componentes
**Solução**: Revisar imports e estilos CSS

### 4. Performance degradada

**Causa**: Re-renders desnecessários
**Solução**: Usar `memo()` e otimizar contexto

## Validação Pós-Migração

### Testes Funcionais

1. Aplicar diferentes combinações de filtros
2. Testar exportação de dados
3. Verificar paginação
4. Validar mensagens de erro

### Testes de Interface

1. Responsividade em diferentes telas
2. Acessibilidade com teclado
3. Compatibilidade entre navegadores
4. Performance de carregamento

### Testes de Integração

1. Funcionamento com outros módulos
2. Permissões de usuário
3. Logs de auditoria
4. Backup e recovery

## Rollback

Se houver problemas críticos após a migração:

1. **Rollback Imediato**

   ```bash
   # Restaurar backup
   rm -rf src/pages/Planning/reports/RSMovementByStack
   mv src/pages/Planning/reports/RSMovementByStack.backup src/pages/Planning/reports/RSMovementByStack
   ```

2. **Reverter rotas**
3. **Atualizar traduções**
4. **Comunicar stakeholders**

## Suporte

Para suporte durante a migração:

- Consulte o [Guia de Desenvolvimento](./development-guide.md)
- Verifique [Documentação da API](./api/)
- Entre em contato com a equipe de desenvolvimento
