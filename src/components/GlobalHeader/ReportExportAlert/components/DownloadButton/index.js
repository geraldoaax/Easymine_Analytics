import React from 'react'
import { VerticalAlignBottomOutlined } from '@ant-design/icons'
import styles from './index.less'

export const DownloadButton = ({ url, ...props }) => {
  return (
    <a {...props} href={url} target="_blank" rel="noopener noreferrer">
      <VerticalAlignBottomOutlined className={styles.downloadIcon} />
    </a>
  )
}
