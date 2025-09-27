# Report Server Development Guide

## Visão Geral

Este diretório contém templates e documentação para desenvolvimento de relatórios baseados em Report Server no projeto EasyMine Frontend.

## Estrutura do Diretório

```
doc/reportserver/
├── README.md                    # Este arquivo
├── development-guide.md         # Guia completo de desenvolvimento
├── migration-guide.md          # Guia de migração de relatórios existentes
├── templates/                  # Templates reutilizáveis
│   ├── basic-report/          # Template básico para relatórios RS
│   ├── chat-enabled-report/   # Template com integração de chat e LLM
│   └── shared/               # Componentes compartilhados
├── examples/                  # Exemplos de implementação
├── api/                      # Documentação da API
└── styling/                  # Estilos e temas
```

## Padrão de Nomenclatura

Todos os relatórios baseados em Report Server devem seguir o padrão:

- **Nome da pasta**: `RS{NomeDoRelatorio}`
- **Localização**: `src/pages/{modulo}/reports/RS{NomeDoRelatorio}/`

## Templates Disponíveis

### 1. Basic Report Template

Template padrão para relatórios simples com filtros e visualização de dados.

### 2. Chat-Enabled Report Template

Template avançado que inclui integração com chat e LLM para análise interativa dos dados.

## Quick Start

1. Copie o template desejado de `templates/` para `src/pages/{modulo}/reports/`
2. Renomeie a pasta seguindo o padrão `RS{NomeDoRelatorio}`
3. Ajuste as constantes em `Settings/Constants.js`
4. Configure os filtros em `Settings/ImperativeFilters.js`
5. Adapte o contexto em `Context/ReportContext.js`

## Documentação Detalhada

- [Guia de Desenvolvimento](./development-guide.md)
- [Documentação da API](./api/)
- [Guia de Migração](./migration-guide.md)

## Suporte

Para dúvidas sobre desenvolvimento de relatórios, consulte a documentação ou entre em contato com a equipe de desenvolvimento.
