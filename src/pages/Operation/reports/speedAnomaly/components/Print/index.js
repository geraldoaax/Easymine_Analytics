import moment from 'moment'
import React, { useContext, useState } from 'react'

// #region import do ContextApi
import { ReportContext } from '@/pages/Operation/reports/speedAnomaly/components/contexts/ReportContext'
// #endregion

import html2canvas from 'html2canvas'
import pdfMake from 'pdfmake/build/pdfmake'
import pdfFonts from 'pdfmake/build/vfs_fonts'

const Print = props => {
  const appcontext = useContext(ReportContext)

  const [piechartImg, setPiechartImg] = useState(null)
  const [data, setData] = useState(null)

  const currentDate = moment().format('LLL')

  appcontext.setShownPrint(false)

  pdfMake.vfs = pdfFonts.pdfMake.vfs

  const canvasPath = document.getElementsByClassName('tachograph-line-chart')
  html2canvas(canvasPath[0])
    .then(canvas => {
      const reportTitle = [
        {
          text: 'Relatório de Anomalia de velocidade',
          fontSize: 20,
          bold: true,
          margin: [0, 20, 0, 45], // left, top, right, bottom
          alignment: 'center',
        },
      ]
      console.log(appcontext.data, `appcontext.data`)
      const dados = appcontext.data.map(data => {
        return [
          {
            text: data.Area,
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data.Clima,
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data.Nome,
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data.Operador,
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data.Data,
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data.Turno,
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },

          {
            text: Number(data.VelocidadeMin).toFixed(2),
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: Number(data.Velocidade).toFixed(2),
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: Number(data.VelocidadeMax).toFixed(2),
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
        ]
      })
      const details = [
        {
          columns: [
            {
              text:
                'Período de: ' +
                moment(appcontext.dateStart).format('DD/MM/YYYY HH:mm:ss') +
                '     à    ' +
                moment(appcontext.dateEnd).format('DD/MM/YYYY HH:mm:ss'),
              alignment: 'left',
              fontSize: 8,
              margin: [5, 5, 5, 5], // left, top, right, bottom}]
            },
          ],
        },

        canvas.width > 100
          ? {
              image: canvas.toDataURL(),
              width: 500,
              alignment: 'center',
              margin: [0, 30, 0, 30],
            }
          : null,

        {
          table: {
            headerRows: 1,
            widths: [
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
              'auto',
            ],
            body: [
              [
                { text: 'Área', style: 'tableHeader', fontSize: 9 },
                { text: 'Clima', style: 'tableHeader', fontSize: 9 },
                {
                  text: 'Nome',
                  style: 'tableHeader',
                  fontSize: 9,
                },
                {
                  text: 'Operador',
                  style: 'tableHeader',
                  fontSize: 9,
                },
                {
                  text: 'Hora',
                  style: 'tableHeader',
                  fontSize: 9,
                },
                { text: 'Turno', style: 'tableHeader', fontSize: 9 },
                {
                  text: 'Velocidade Mínimo',
                  style: 'tableHeader',
                  fontSize: 9,
                },
                {
                  text: 'Velocidade',
                  style: 'tableHeader',
                  fontSize: 9,
                },
                {
                  text: 'Velocidade Máximo',
                  style: 'tableHeader',
                  fontSize: 9,
                },
              ],
              ...dados,
            ],
          },

          layout: {
            hLineWidth: function(i, node) {
              return i === 0 || i === node.table.body.length ? 2 : 1
            },
            vLineWidth: function(i, node) {
              return i === 0 || i === node.table.widths.length ? 2 : 1
            },
            hLineColor: function(i, node) {
              return i === 0 || i === node.table.body.length ? 'gray' : 'gray'
            },
            vLineColor: function(i, node) {
              return i === 0 || i === node.table.widths.length ? 'gray' : 'gray'
            },
            fillColor: function(rowIndex, node, columnIndex) {
              return rowIndex % 2 === 0 ? '#CCCCCC' : null
            },
          },
        },
      ]

      function Rodape(currentPage, pageCount) {
        return [
          {
            text:
              'Relatório emitido em: ' +
              currentDate +
              '                           ' +
              currentPage +
              ' / ' +
              pageCount,
            alignment: 'left',
            fontSize: 9,
            margin: [10, 10, 10, 0], // left, top, right, bottom
          },
        ]
      }

      const docDefinitions = {
        pageSize: 'A4',
        pageMargins: [40, 100, 40, 40],
        alignment: 'center',
        header: [reportTitle],
        content: [details],

        footer: Rodape,
      }

      pdfMake.createPdf(docDefinitions).download('Tacógrafo Virtual.pdf')
    })
    .catch(error => {
      console.log('error on create pdf', error)
    })

  return <> </>
}

export default Print
