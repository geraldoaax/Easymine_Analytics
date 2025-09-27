import React, { useContext } from 'react'
import { Col } from 'antd'
import styles from './index.less'

import { ActionButtons } from './Components/ActionButtons'
import { ReportContext } from '../../../Context/ReportContext'
import { RefreshButton } from './Components/RefreshButton'

export const Actions = () => {
  const appContext = useContext(ReportContext)
  const { Search, loading } = appContext

  return (
    <Col>
      <div className={styles.Row}>
        <Col className={styles.Container}>
          <ActionButtons>
            <RefreshButton
              loading={loading}
              disabled={loading}
              onClick={Search}
            />
          </ActionButtons>
        </Col>
      </div>
    </Col>
  )
}
