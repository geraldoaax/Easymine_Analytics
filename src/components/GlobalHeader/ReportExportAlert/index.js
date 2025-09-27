import React, { useRef, useState, useEffect } from 'react'
import { Tooltip, Badge, Modal } from 'antd'
import { DownOutlined, FileExcelOutlined } from '@ant-design/icons'
import { formatMessage } from 'umi'
import styles from './index.less'
import { deleteAlert, getAlerts } from './api'
import { ReportTable } from './components/ReportTable'
import { ReloadButton } from './components/ReloadButton'

const UPDATE_INTERVAL_MINUTES = 2 // 2 minutes

export const ReportExportAlert = () => {
  const [modalVisible, setModalVisible] = useState(false)
  const [count, setCount] = useState(0)
  const [reports, setReports] = useState([])

  const minutes = useRef(0)

  const showModal = () => {
    setModalVisible(true)
  }

  const hideModal = () => {
    setModalVisible(false)
  }

  const handleDelete = async id => {
    await deleteAlert({ id })
    await loadReports()
  }

  const loadReports = async () => {
    try {
      const data = await getAlerts()

      if (!_.isArray(data)) {
        return setReports([])
      }

      setReports(data)
      setCount(data.length)
    } catch (error) {}
  }

  useEffect(() => {
    loadReports()
    const id = setInterval(() => {
      minutes.current = minutes.current + 1
      if (minutes.current % UPDATE_INTERVAL_MINUTES === 0) {
        loadReports()
      }
    }, 60000)
    return () => clearInterval(id)
  }, [minutes])

  return (
    <>
      <Tooltip
        title={formatMessage({ id: 'report.export.alert.title' })}
        onClick={showModal}
      >
        <Badge
          size="small"
          count={count}
          overflowCount={99}
          onClick={showModal}
          color="#4096FF"
        >
          <FileExcelOutlined className={styles.icon} />
        </Badge>
      </Tooltip>
      <Modal
        title={
          <div>
            <ReloadButton
              style={{ marginRight: 10 }}
              onClick={() => loadReports()}
            />
            {formatMessage({ id: 'report.export.alert.title' })}
          </div>
        }
        open={modalVisible}
        onCancel={hideModal}
        footer={null}
        width={800}
      >
        <div className={styles.container}>
          <ReportTable data={reports} onDelete={handleDelete} />
        </div>
      </Modal>
    </>
  )
}
