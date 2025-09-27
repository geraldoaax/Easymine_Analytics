import React, { useEffect, useState } from 'react'
import { Row, Spin } from 'antd'
import { formatMessage } from 'umi'
import styles from './index.less'
import { list } from './services/api'
import { Colorbox } from './Components/Colorbox'
import { TUseState } from '@/types'


/**
 * 
 * @param {object} Props
 * @param {string} Props.id
 * @param {string} Props.tableName
 * @param {boolean} Props.refresh
 * @returns {JSX.Element}
 */
export const RegisterHistory = ({ id, tableName, refresh }) => {

  /**
   * @type {TUseState<string[]>}
   */
  const [data, setData] = useState([formatMessage({ id: 'historic.empty.result' })])
  const [loading, setLoading] = useState(false)

  async function loadData() {

    try {

      setLoading(true)

      const historicUser = await list({ Id: id, TableName: tableName })

      console.log('historicUser', historicUser)

      const dataSplit =
        historicUser.length >= 1
          ? historicUser[0].Historic !== null
            ? historicUser[0].Historic.split(';')
            : [formatMessage({ id: 'historic.empty.result' })]
          : [formatMessage({ id: 'historic.empty.result' })]
      setData(dataSplit)

    }
    catch (e) {
      console.log('error', e)
    }
    finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [id, refresh])

  /**
   * 
   * @param {string} description 
   * @returns 
   */
  const checkColor = (description) => {
    const match = description.match(
      /([\s\w\(\)á]+ Cor\s+para\s+)(#[\d\w]+)(\s+[\s\w\/\:]+)/
    )

    return {
      isColor: match ? true : false,
      color: match ? match[2] : '',
      pref: match ? match[1] : '',
      suf: match ? match[3] : '',
    }
  }

  return loading ? (
    <div>
      <Spin />
    </div>
  ) : (
    <div className={styles.div}>
      {data.map(item => {
        const { isColor, color, pref, suf } = checkColor(item)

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

