import { Card } from 'antd'
import React from 'react'
// import styles from './index.less'

function MediumCard({ title, ...rest }) {
  return (
    <div>
      {/* <p
        style={{
          fontSize: 14,
          // color: 'rgba(0, 0, 0, 0.85)',
          marginBottom: 16,
          fontWeight: 500,
        }}
      >
        Group title
      </p> */}
      <Card
        type="inner"
        title={title}
        {...rest}
        headStyle={{
          fontWeight: 'bold',
          marginTop: '1rem',
          textAlign: 'center',
        }}
        style={{
          fontSize: '3rem',
          fontWeight: 'normal',
          textAlign: 'center',
        }}
      // extra={<a href="#">More</a>}
      >
      </Card>
    </div >
  )
}

export default MediumCard
