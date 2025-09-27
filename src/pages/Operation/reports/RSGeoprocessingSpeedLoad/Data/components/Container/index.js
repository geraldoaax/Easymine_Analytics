import React from 'react'
import styles from './index.less'

export const Container = ({ children }) => {
  return <div className={styles.Container}>{children}</div>
}
