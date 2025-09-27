// Container para tabelas do relatório com chat
import styled from 'styled-components'

export const TableContainer = styled.div`
  width: 100%;

  /* Estilos para tabelas */
  .ant-table-wrapper {
    .ant-table-thead > tr > th {
      font-weight: 600;
      background: #f0f2f5;
    }

    /* Highlight para dados mencionados no chat */
    .highlighted-row {
      background-color: #fff7e6;
    }

    .highlighted-cell {
      background-color: #fffbe6;
      border: 1px solid #fadb14;
    }
  }

  /* Adicione estilos customizados para tabelas com chat */
`
