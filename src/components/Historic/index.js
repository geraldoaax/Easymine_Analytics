import React, { memo, useEffect, useState } from 'react'
import { Row, Spin } from 'antd'
import { formatMessage } from 'umi'

import classNames from 'classnames'

import { historic } from './services/api'
import styles from './index.less'

const Colorbox = ({ color, backgroundColor }) => {
  return (
    <div
      style={{
        width: 15,
        height: 15,
        marginTop: 5,
        marginLeft: 5,
        marginRight: 5,
        color,
        backgroundColor,
        borderStyle: 'solid',
        borderColor: '#000',
      }}
    />
  )
}

function Historic(props) {
  const { id, tableName, historico } = props
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  async function loadData() {
    setData([])

    setLoading(true)
    // console.log('ID E TABLE NAME: ', id, tableName);
    const historicUser = await historic({ Id: id, TableName: tableName })
    // console.log(historicUser);
    // console.log('historicUser length ', historicUser.length);
    const dataSplit =
      historicUser.length >= 1
        ? historicUser[0].Historic !== null
          ? historicUser[0].Historic.split(';')
          : [formatMessage({ id: 'historic.empty.result' })]
        : [formatMessage({ id: 'historic.empty.result' })]
    // console.log('dataSplit', dataSplit);
    setData(dataSplit)

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [id, historico])

  const checkColor = description => {
    const match = description.match(
      /([\s\w\(\)á]+ Cor\s+para\s+)(#[\d\w]+)(\s+[\s\w\/\:]+)/
    )

    return match ? [true, match[2], match[1], match[3]] : [false]
  }

  return loading ? (
    <div>
      <Spin />
    </div>
  ) : (
    <div className={classNames(classNames, styles.div)}>
      {data.map(item => {
        const [isColor, color, pref, suf] = checkColor(item)

        return isColor ? (
          <Row>
            <p className={styles.historicText}>{pref}</p>
            <p className={styles.historicText} style={{ paddingLeft: 2 }}>
              {color}
            </p>
            <Colorbox color={color} backgroundColor={color} />
            <p className={styles.historicText}>{suf}</p>
          </Row>
        ) : (
          <p className={styles.historicText}>
            {item?.replace('[INFINITY]', '∞')}
          </p>
        )
      })}
    </div>
  )
}

export default memo(Historic)
