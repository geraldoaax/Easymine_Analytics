import React from 'react'
import { formatMessage } from 'umi'
import styles from './index.less'

function ChartContainer({
  children,
  isEmptyComponent = false,
  headerComponent,
  title,
  titleAlign = 'start',
  hide = false,
  width,
}) {
  if (hide) return <></>
  return (
    <div className={styles.chartContainer} style={{ width: width }}>
      {(!!title || !!headerComponent) && (
        <div className={styles.header}>
          {title && (
            <>
              <h3 style={{ textAlign: titleAlign }}>{title}</h3>
            </>
          )}
          {headerComponent}
        </div>
      )}
      {isEmptyComponent ? (
        <h5>{formatMessage({ id: 'dashboard.container.empty' })}</h5>
      ) : (
        <>{children}</>
      )}
    </div>
  )
}

export default ChartContainer
