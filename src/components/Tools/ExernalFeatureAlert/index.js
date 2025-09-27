import { useState, useEffect, useMemo } from 'react'
import { Alert, Button, Space, Typography } from 'antd'
import { isEnabled, listAlerts, } from './services/api'
import { formatMessage } from 'umi'
import moment from 'moment'
import styles from './index.less'

const { Text, Title } = Typography

const ExternalFuncionalityLocalization = {
  1: 'tools.external.functionality.weight.scale',
}

const AlertMessage = ({ FuncionalidadeExternaID, Online }) => {
  return (
    <div className={styles.alert}>
      <Text className={styles.title}>
        {`${formatMessage({
          id: ExternalFuncionalityLocalization[FuncionalidadeExternaID]
        })}:`}
      </Text>

      <Text className={styles.defaultText}>
        {
          Online ?
            formatMessage({ id: "tools.external.functionality.alert.not.respond.msg" })
            :
            formatMessage({ id: 'tools.external.functionality.alert.offline.msg' })
        }
      </Text>
    </div>
  )
}

const adjustDate = (date) => {
  return date ? moment(date.replace('Z', '')).toDate() : null;
}

export const ExernalFeatureAlert = () => {

  const [alerts, setAlerts] = useState([])
  const alertsLimited = useMemo(() => alerts.slice(0, 2), [alerts])

  const loadData = async () => {
    const enable = await isEnabled()

    if (!enable) {
      return setAlerts([])
    }

    listAlerts()
      .then(response => {
        if (!_.isArray(response)) {
          return setAlerts([])
        }
        setAlerts(response.filter(alert => alert.Online === false || (alert.Online === true && moment().diff(adjustDate(alert.Data), 'minutes') > 10)))
      })
      .catch(error => {
        console.log('ExernalFeatureAlert:', error)
      })
  }

  useEffect(() => {
    loadData()
    const id = setInterval(() => {
      loadData()
    }, 60000)
    return () => clearInterval(id)
  }, [])

  return (
    <Space
      direction="vertical"
      style={{
        width: '100%',
        maxHeight: '200px',
        overflowY: 'scroll',
      }}
    >
      {alertsLimited.map(alert => (
        <AlertMessage {...alert} key={alert.FuncionalidadeExternaID} />
      ))}
    </Space>
  )
}
