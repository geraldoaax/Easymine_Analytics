import { useState, useEffect, useContext, useMemo } from 'react'
import { Alert, Button, Space, Typography } from 'antd'
import { listAlerts, disableAlert } from './services/api'
import { formatMessage } from 'umi'
import moment from 'moment'
import styles from './index.less'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { FlowContext } from '@/pages/Operation/controls/Flow/contexts/FlowContext'

const { Text, Title } = Typography

const DefaultText = ({ textId, values }) => {
  const mapValues = (text, values) => {
    const keys = Object.keys(values)

    let result = text

    keys.forEach(key => {
      result = result.replace(`{${key}}`, values[key])
    })

    return result
  }

  return (
    <Text className={styles.defaultText}>
      {mapValues(formatMessage({ id: textId }), values)}
    </Text>
  )
}

const AlertMessage = ({ Tag, DataInicio, Id, Atividade, Operador, onOk }) => {
  return (
    <Alert
      message={
        <Title level={4}>
          {`${formatMessage({
            id: 'operation.alert.title',
          })}  ${Tag}`}
        </Title>
      }
      description={
        <div className={styles.container}>
          <DefaultText
            textId="operation.alert.msg"
            values={{
              Tag,
              DataInicio: moment(DataInicio)
                .utc(false)
                .format(getDefaultDateTimeFormat()),
              Atividade,
              Operador,
            }}
          />
        </div>
      }
      type="info"
      showIcon
      action={
        <Space direction="vertical">
          <Button
            size="small"
            className={styles.button}
            onClick={() => {
              onOk && onOk(Id)
            }}
          >
            OK
          </Button>
        </Space>
      }
    />
  )
}

export const OperationAlert = () => {
  const [alerts, setAlerts] = useState([])
  const { sector: SetorID } = useContext(FlowContext)
  const alertsLimited = useMemo(() => alerts.slice(0, 2), [alerts])

  const loadData = async SetorID => {
    listAlerts(SetorID)
      .then(response => {
        if (!_.isArray(response)) {
          return setAlerts([])
        }

        setAlerts(response)
      })
      .catch(error => {
        console.log('OperationAlert:', error)
      })
  }

  const handleDisableAlert = async Id => {
    await disableAlert(Id)
    loadData(SetorID)
  }

  useEffect(() => {
    loadData(SetorID)
    const id = setInterval(() => {
      loadData(SetorID)
    }, 30000)
    return () => clearInterval(id)
  }, [SetorID])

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
        <AlertMessage {...alert} key={alert.Id} onOk={handleDisableAlert} />
      ))}
    </Space>
  )
}
