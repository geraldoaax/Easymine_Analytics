/* eslint-disable no-return-assign */
/* eslint-disable react/prefer-stateless-function */
import { formatMessage } from 'umi'
import React, { useContext, useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { FilePdfTwoTone, SecurityScanTwoTone } from '@ant-design/icons'
import { Button, Tooltip } from 'antd'
import styles from './index.css'
import moment from 'moment'

import { standardizationWords } from '@/utils/string'

// #region import do ContextApi
import { ReportContext } from '@/pages/Operation/reports/operations/components/contexts/ReportContext'
// #endregion

import pdfMake from 'pdfmake/build/pdfmake'
import pdfFonts from 'pdfmake/build/vfs_fonts'

import html2canvas from 'html2canvas'

const Print = props => {
  const appcontext = useContext(ReportContext)

  const [piechartImg, setPiechartImg] = useState(null)
  const [data, setData] = useState(null)

  const currentDate = moment().format('LLL')

  appcontext.setShownPrint(false)

  pdfMake.vfs = pdfFonts.pdfMake.vfs

      const reportTitle = [
        {
          text:`${formatMessage({
            id: 'reportOperations.title',
          })}` ,
          fontSize: 20,
          bold: true,
          margin: [0, 20, 0, 45], // left, top, right, bottom
          alignment: 'center',
        },
      ]


      const dados = appcontext.data.map(data => {

        return [
          {
            text: data.Tag,
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data.Frota,
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data.Frente,
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data['DataHoraInício'],
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data['DataHoraFim'],
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data['Horatotal'],
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data['HoraDecimal'],
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data['UsuárioResponsável'],
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data['UsuárioObservação'],
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
          {
            text: data['Observação'],
            fontSize: 8,
            margin: [0, 0, 0, 0],
          },
         ]
      })

      const details = [

        {
          columns: [
            {
              text: appcontext.currentOperation?'':
              `${formatMessage({
                id: 'reportOperations.period',
              })}`
                 +
                moment(appcontext.startDate).format('DD/MM/YYYY HH:mm:ss') + '    '+
                `${formatMessage({
                  id: 'reportOperations.tothe',
                })}` +  '    '+
                moment(appcontext.endDate).format('DD/MM/YYYY HH:mm:ss'),
              alignment: 'left',
              fontSize: 8,
              margin: [5, 5, 5, 5], // left, top, right, bottom}]
            },
          ],
        },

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
              'auto',
            ],
            body: [
              [
              { text: `${formatMessage({
                  id: 'reportOperations.columTable.Tag',
                })}`,
                style: 'tableHeader',
                fontSize: 9,
              },
                { text: `${formatMessage({
                  id: 'reportOperations.columTable.Frota',
                })}`,
                style: 'tableHeader',
                fontSize: 9,
              },
              { text: `${formatMessage({
                  id: 'reportOperations.columTable.Frente',
                })}`,
                style: 'tableHeader',
                fontSize: 9,
              },
              { text: `${formatMessage({
                  id: 'reportOperations.columTable.DataHoraInício',
                })}`,
                style: 'tableHeader',
                fontSize: 9,
             },
             { text: `${formatMessage({
                  id: 'reportOperations.columTable.DataHoraFim',
                })}`,
                style: 'tableHeader',
                fontSize: 9,
             },
             { text: `${formatMessage({
                  id: 'reportOperations.columTable.Horatotal',
                })}`,
                style: 'tableHeader',
                fontSize: 9,
             },
             { text: `${formatMessage({
                  id: 'reportOperations.columTable.HoraDecimal',
                })}`,
                style: 'tableHeader',
                fontSize: 9,
             },
             { text: `${formatMessage({
                  id: 'reportOperations.columTable.UsuárioResponsável',
                })}`,
                style: 'tableHeader',
                fontSize: 9,
              },
              { text: `${formatMessage({
                  id: 'reportOperations.columTable.UsuárioObservação',
                })}`,
                style: 'tableHeader',
                fontSize: 9,
              },
              { text: `${formatMessage({
                  id: 'reportOperations.columTable.Observação',
                })}`,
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
            `${formatMessage({
              id: 'reportOperations.issuedOn',
            })}`
               +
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
        pageOrientation: 'landscape',
        pageBreak: 'after',

        footer: Rodape,
      }

      pdfMake.createPdf(docDefinitions).download(`${formatMessage({
        id: 'reportOperations.titlepdf.operations',
      })}`)


  return <> </>
}

export default Print
