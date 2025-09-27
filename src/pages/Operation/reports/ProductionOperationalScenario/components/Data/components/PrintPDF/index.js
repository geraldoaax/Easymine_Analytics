import React, { useContext, useRef } from 'react'
import { PrinterFilled } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import { formatMessage } from 'umi'
import { Button } from 'antd'

import Page from './Page'
import { TITLE_ID } from '../../../../Settings/Constants'
import { ReportContext } from '../../../../Context/ReportContext'
import styles from './index.less'

const title = formatMessage({
  id: TITLE_ID,
})

const PrintPDF = ({ pages = [] }) => {
  const { imperativeFiltersValues, logos } = useContext(ReportContext)
  const { dateStart, dateEnd } = imperativeFiltersValues
  const contentRef = useRef()
  const reactToPrintFn = useReactToPrint({
    documentTitle: title,
    content: () => contentRef.current,
    pageStyle: `
      .ant-table.ant-table-small {
        font-size: 10px !important;
        color: #FFFFFF !important;
      }
      @page {
        padding: 0;
        margin: 0;
        background-image: none !important;
        size: A4 landscape;
      }
    `,
  })

  const PrintContent = () => (
    <div className={styles.mainPrint}>
      <div ref={contentRef} className={styles.printContent}>
        {pages.map((page, index) => {
          return (
            <Page
              key={index}
              title={title}
              dateStart={dateStart}
              dateEnd={dateEnd}
              easymineLogo={logos.easymineLogo}
              clientLogo={logos.clientLogo}
              children={page}
            />
          )
        })}
      </div>
    </div>
  )

  return (
    <div style={{ marginBottom: 16 }}>
      <Button
        data-test-id="print-button"
        className={styles.Button}
        onClick={reactToPrintFn}
        icon={<PrinterFilled />}
      >
        {formatMessage({ id: 'maintenance.schedule.toolbar.print' })}
      </Button>
      <PrintContent />
    </div>
  )
}

export default PrintPDF
