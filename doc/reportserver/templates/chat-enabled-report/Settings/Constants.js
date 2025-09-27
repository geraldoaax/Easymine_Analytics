// Template para constantes do relatório com Chat/LLM
// Substitua {REPORT_NAME} pelo nome do seu relatório
// Substitua {MODULE_PATH} pelo caminho do módulo no Report Server

export const TITLE_ID = 'report.title.{REPORT_NAME}' // Título do relatório
export const FILENAME_ID = 'report.title.{REPORT_NAME}' // Nome do arquivo
export const SOURCE_DATA_URL = '/{MODULE_PATH}/{REPORT_NAME}' // Caminho do arquivo no Report Server
export const REPORT_TYPE_ID = '{REPORT_NAME}' // Tipo do relatório utilizado pelo report para exportação xls

// Configurações específicas para Chat/LLM
export const CHAT_CONFIG = {
  enabled: true,
  model: 'gpt-4', // ou outro modelo configurado
  systemPrompt: `Você é um assistente especializado em análise de dados do relatório {REPORT_NAME}.
    Ajude o usuário a interpretar os dados, identificar padrões e fornecer insights relevantes.`,
  maxTokens: 1000,
  temperature: 0.7,
}

// Configurações do painel de chat
export const CHAT_PANEL_CONFIG = {
  width: 400,
  minWidth: 300,
  maxWidth: 600,
  defaultPosition: 'right', // 'right', 'left', 'bottom'
  collapsible: true,
  resizable: true,
}
