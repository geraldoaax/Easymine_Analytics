import { useContext, useEffect, useState } from 'react'
import { Button, Tooltip } from 'antd'
import { formatMessage } from 'umi'
import { FilePdfTwoTone } from '@ant-design/icons'
import pdfMake from 'pdfmake/build/pdfmake'
import pdfFonts from 'pdfmake/build/vfs_fonts'
import moment from 'moment'
import { formatDataInPages, getDates, getFileName } from './Utils'
import { ReportContext } from '../../Context/ReportContext'
import styles from './index.less'

pdfMake.vfs = pdfFonts.pdfMake.vfs

export const Pdf = () => {
  const [doc, setDoc] = useState(null)
  const appcontext = useContext(ReportContext)

  const { imperativeFilterOptions, filteredData } = appcontext

  const { dateStart, dateEnd } = getDates(imperativeFilterOptions)

  const handleSubmit = () => {
    if (doc) {
      try {
        pdfMake.createPdf(doc).download(getFileName())
      } catch (error) {
        console.log('error', error)
      }
    }
  }

  useEffect(() => {
    setDoc(formatDataInPages(filteredData, dateStart, dateEnd))
  }, [filteredData, dateStart, dateEnd])

  return (
    <Tooltip
      className={styles.Margin}
      title={formatMessage({ id: 'button.export.pdf.tooltip' })}
    >
      <Button
        data-test-id="pdf-button"
        onClick={handleSubmit}
        className={styles.Button}
        shape="circle"
        icon={<FilePdfTwoTone twoToneColor="#f04134" />}
      ></Button>
    </Tooltip>
  )
}
