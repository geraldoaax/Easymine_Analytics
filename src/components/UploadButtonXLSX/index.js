import { FileExcelOutlined } from '@ant-design/icons'
import { Button, Col, Row, Upload, Typography, notification } from 'antd'
import { memo, useEffect, useState } from 'react'
import { formatMessage } from 'umi'
import * as XLSX from 'xlsx'
import styles from './index.less'

const { Text } = Typography

function UploadButtonXLSX({
  hasData,
  onFileRemove,
  onUpload,
  onError,
  disabled,
  acceptFormats = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'application/excel',
    'text/csv',
  ],
}) {
  const [fileSelected, setFileSelected] = useState(null)
  const [uploading, setUploading] = useState(false)

  const handleUpload = () => {
    setUploading(true)
    onError && onError(null)
    try {
      const reader = new FileReader()
      reader.onload = function(event) {
        const importingData = event.target.result
        const workbook = XLSX.read(importingData, { type: 'binary' })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
          defval: null,
          range: 0,
          raw: false,
        })
        if (!jsonData.length) {
          const errorMsg = formatMessage({ id: 'productionGoals.no.data' })
          onError && onError(errorMsg)
          return
        }
        onUpload(jsonData)
      }
      reader.readAsArrayBuffer(fileSelected)
    } catch (error) {
      onError && onError(formatMessage({ id: 'productionGoals.upload.error' }))
    } finally {
      setTimeout(() => {
        setUploading(false)
      }, 1000)
    }
  }

  useEffect(() => {
    if (hasData) {
      if (!fileSelected) {
        setFileSelected({
          name: formatMessage({ id: 'source.copy.paste' }),
        })
      }
    } else {
      setFileSelected(null)
    }
  }, [hasData])

  return (
    <Row className={styles.importArea}>
      <Col>
        <Upload
          disabled={hasData}
          showUploadList={false}
          onRemove={onFileRemove}
          beforeUpload={file => {
            if (!acceptFormats.includes(file.type)) {
              notification.warn({
                message: formatMessage({
                  id: 'productionGoals.upload.invalid.format',
                }),
                description: formatMessage({
                  id: 'source.upload.accepts.format',
                }),
              })
            } else {
              setFileSelected(file)
            }
            setUploading(false)
            return false
          }}
          fileList={fileSelected ? [fileSelected] : []}
          accept={acceptFormats}
        >
          <Button disabled={hasData || disabled} icon={<FileExcelOutlined />}>
            {formatMessage({ id: 'productionGoals.upload.select.file' })}
          </Button>
        </Upload>
        <Text
          ellipsis
          style={{
            maxWidth: '640px',
            paddingLeft: '5px',
          }}
        >
          {fileSelected?.name}
        </Text>
      </Col>

      <Button
        type="primary"
        onClick={() => {
          if (hasData) {
            onFileRemove && onFileRemove()
            setFileSelected(null)
            return
          }
          handleUpload()
        }}
        disabled={!fileSelected || disabled}
        loading={uploading}
      >
        {formatMessage({
          id: uploading
            ? 'productionGoals.uploading'
            : hasData
            ? 'expressions.clear'
            : 'productionGoals.start.upload',
        })}
      </Button>
    </Row>
  )
}

export default memo(UploadButtonXLSX)
