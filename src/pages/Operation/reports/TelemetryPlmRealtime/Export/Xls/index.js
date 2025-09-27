import { ReportContext } from '../../Context/ReportContext'
import { Button, Tooltip } from 'antd'
import { useContext, useState, useEffect } from 'react'
import { formatMessage } from 'umi'
import { tabColumns } from '../../Settings/TabColumns'
import ExportJsonExcel from 'js-export-excel'
import { FileExcelTwoTone } from '@ant-design/icons'
import { TITLE_ID, FILENAME_ID } from '../../Settings/Constants'
import styles from './index.less'

const formatDataInSheet = data => {
  const option = {}
  const dataTable = []
  option.fileName = formatMessage({ id: FILENAME_ID }) + '.xlsx'

  option.datas = [
    {
      sheetData: data,
      sheetName: 'sheet',
      sheetFilter: tabColumns.map(item => item.name),
      sheetHeader: tabColumns.map(item => formatMessage({ id: item.titleId })),
    },
  ]

  return option
}

export const Xls = () => {
  const [options, setOptions] = useState({})

  const appcontext = useContext(ReportContext)

  const { filteredData } = appcontext

  const handleSubmit = () => {
    const toExcel = new ExportJsonExcel(options)
    toExcel.saveExcel()
  }

  useEffect(() => {
    setOptions(formatDataInSheet(filteredData))
  }, [filteredData])

  return (
    <Tooltip
      className={styles.Margin}
      title={formatMessage({ id: 'button.export.xls.tooltip' })}
    >
      <Button
        data-test-id="xls-button"
        onClick={handleSubmit}
        className={styles.Button}
        shape="circle"
        icon={<FileExcelTwoTone twoToneColor="#00a854" />}
      ></Button>
    </Tooltip>
  )
}
