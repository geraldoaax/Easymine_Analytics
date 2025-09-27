import React, { memo } from 'react'
import { Tabs } from 'antd'
import styles from './index.less'

function TabStructure({ tabs, title, onTabChange }) {
  const { TabPane } = Tabs

  const tabHandler = key => {
    if (!!onTabChange) {
      onTabChange(key)
    }
  }
  return (
    <div>
      <h1>{title}</h1>
      <div className={styles.container}>
        <Tabs onChange={tabHandler}>
          {tabs.map((item, index) => (
            <TabPane tab={item.title} key={index} forceRender>
              <div className={styles.content}>{item.component}</div>
            </TabPane>
          ))}
        </Tabs>
      </div>
    </div>
  )
}

export default memo(TabStructure)
