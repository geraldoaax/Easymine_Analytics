import { Button, Tooltip } from 'antd';
import { formatMessage } from 'umi';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx-js-style';
import { FileExcelTwoTone } from '@ant-design/icons';
import { TITLE_ID, FILENAME_ID } from '../../Settings/Constants';
import styles from './index.less';

const generateExcelFile = (data, columns, totals) => {
  const workbook = XLSX.utils.book_new();
  const sheetData = [];

  // Adiciona uma linha vazia para receber o título do relatorio
  const titleSheet = [''];
  sheetData.push(titleSheet);

  // Adiciona os titulos das colunas  
  const titleColumns = columns.map(item => formatMessage({ id: item.title || item.titleId }));
  sheetData.push(titleColumns);

  // Adciona os dados
  data.forEach(item => {
    const row = columns.map(column => item[column.name]);
    sheetData.push(row);
  });
  const ws = XLSX.utils.aoa_to_sheet(sheetData);

  // Merge das celulas do titulo e da celula total
  const lastRowIndex = data.length + 2;
  ws['!merges'] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: columns.length - 1 } },
    { s: { r: lastRowIndex, c: 0 }, e: { r: lastRowIndex, c: 2 } } // merge das celulas A B e C no final dos dados para o total
  ];

  // Insere o titulo e o texto total ao final das linhas
  XLSX.utils.sheet_add_aoa(ws, [[formatMessage({ id: TITLE_ID })]], { origin: "A1" });
  XLSX.utils.sheet_add_aoa(ws, [['TOTAL']], { origin: `A${lastRowIndex + 1}` });
  XLSX.utils.sheet_add_aoa(ws, [['TOTAL']], { origin: `B${lastRowIndex + 1}` });
  XLSX.utils.sheet_add_aoa(ws, [['TOTAL']], { origin: `C${lastRowIndex + 1}` });

  // define os estilos da celula total
  const styleTotals = {
    font: { sz: 12, bold: true },
    alignment: { vertical: 'center', horizontal: 'center' },
    border: {
      top: { style: "thin" },
      bottom: { style: "thin" },
    }
  }
  const styleTotalLabel = {
    ...styleTotals,
    alignment: { vertical: 'center', horizontal: 'right' },
  }
  ws[`A${lastRowIndex + 1}`].s = styleTotalLabel;
  ws[`B${lastRowIndex + 1}`].s = styleTotalLabel;
  ws[`C${lastRowIndex + 1}`].s = styleTotalLabel;

  //add dados do totais
  const { totalMassa, totalTeores } = totals;
  ws[`D${lastRowIndex + 1}`] = { v: totalMassa, s: styleTotals } // Total Massa  
  for (let columnIndex = 4; columnIndex < (columns.length); columnIndex++) {
    const letter = numberToLetter(columnIndex + 1)
    const valueTotalTeor = totalTeores[columns[columnIndex].name].total
    XLSX.utils.sheet_add_aoa(ws, [[valueTotalTeor]], { origin: `${letter}${lastRowIndex + 1}` });
    ws[`${letter}${lastRowIndex + 1}`].s = styleTotals
  }

  // define altura dos titulos e largura da celula total
  ws['!rows'] = [{ hpt: 40, hpx: 40 }];
  ws['!rows'][1] = { hpt: 20, hpx: 20 };
  ws['!rows'][lastRowIndex] = { hpt: 20, hpx: 20 };
  ws['!cols'] = [ // Largura das colunas A, B e C (total)
    { wch: 20 },
    { wch: 20 },
    { wch: 20 },
  ];

  // define o estilo do titulo
  const titleStyle = {
    font: { sz: 15, bold: true },
    alignment: { horizontal: 'center', vertical: 'center' },
  };
  ws["A1"].s = titleStyle

  // define o estilo dos titulos das colunas e centraliza os valores dos teores
  columns.forEach((col, index) => {
    const letter = numberToLetter(index + 1)
    ws[`${letter}2`].s = {
      font: { sz: 12, bold: true },
      alignment: { vertical: 'center', horizontal: (index + 1) > 3 ? 'center' : 'left' },
      border: {
        top: { style: "thin" },
        bottom: { style: "thin" },
      }
    }

    // centraliza o valor dos teores
    if ((index + 1) > 3) {
      for (let rowIndex = 1; rowIndex <= data.length; rowIndex++) {
        ws[`${letter}${rowIndex + 2}`].s = {
          alignment: { vertical: 'center', horizontal: 'center' },
        };
      }
    }
  })

  XLSX.utils.book_append_sheet(workbook, ws, formatMessage({ id: TITLE_ID }));
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

  // Cria um Blob e salva o arquivo
  const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  saveAs(blob, formatMessage({ id: FILENAME_ID }) + '.xlsx');
};

function numberToLetter(number) {
  let columnLetter = '';
  while (number > 0) {
    const remainder = (number - 1) % 26;
    columnLetter = String.fromCharCode(65 + remainder) + columnLetter;
    number = Math.floor((number - 1) / 26);
  }
  return columnLetter;
}

export const Xls = ({ data, columns, totals }) => {
  const handleSubmit = () => {
    if (data.length) {
      generateExcelFile(data, columns, totals);
    }
  };

  return (
    <Tooltip
      className={styles.Margin}
      title={formatMessage({ id: 'button.export.xls.tooltip' })}
    >
      <Button
        onClick={handleSubmit}
        className={styles.Button}
        shape="circle"
        icon={<FileExcelTwoTone twoToneColor="#00a854" />}
      ></Button>
    </Tooltip>
  );
};
