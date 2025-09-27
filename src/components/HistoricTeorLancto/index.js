import React, { memo, useEffect, useState } from 'react'
import { Row, Spin, Typography } from 'antd'
import { formatMessage } from 'umi'
import moment from 'moment'

import {
  formatDateTime,
} from '@/utils/report/tableUtils'

import classNames from 'classnames'

import { historic } from './services/api'
import styles from './index.less'
const { Title } = Typography;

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
    const historicUser = await historic({ FrenteLocalID: id })
  
    setData(historicUser)

    setLoading(false)
  }

  useEffect(() => {
    loadData()
  }, [id, historico])


  return loading ? (
    <div>
      <Spin />
    </div>
  ) : (
    <div className={classNames(classNames, styles.div)}>
      <Typography>
        <Title level={5}>{formatMessage({ id: 'expressions.modifiedContents' })}</Title>

      </Typography>
     
      {
      data.map(item => (   
        <p className={styles.historicText}>{`${formatMessage({id: 'expressions.modifiedContent'})} -  ${formatMessage({ id: 'expressions.user' })} ${item.Nome}  (Login ${item.UserLogin}) ${formatMessage({ id: 'expressions.modified' })} ${item.Descricao} ${formatMessage({ id: 'expressions.to' })} ${item.Valor} ${formatMessage({ id: 'expressions.inDate'})} ${formatDateTime(item.Data)} ` }</p>
      ))
    }
    </div>
  )
}

export default memo(Historic)
