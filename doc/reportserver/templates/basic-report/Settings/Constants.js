// Template para constantes do relatório
// Substitua {REPORT_NAME} pelo nome do seu relatório
// Substitua {MODULE_PATH} pelo caminho do módulo no Report Server

export const TITLE_ID = 'report.title.{REPORT_NAME}' // Título do relatório
export const FILENAME_ID = 'report.title.{REPORT_NAME}' // Nome do arquivo
export const SOURCE_DATA_URL = '/{MODULE_PATH}/{REPORT_NAME}' // Caminho do arquivo no Report Server
export const REPORT_TYPE_ID = '{REPORT_NAME}' // Tipo do relatório utilizado pelo report para exportação xls

// Exemplo de uso:
// export const TITLE_ID = 'report.title.productionSummary'
// export const FILENAME_ID = 'report.title.productionSummary'
// export const SOURCE_DATA_URL = '/Production/ProductionSummary'
// export const REPORT_TYPE_ID = 'ProductionSummary'
