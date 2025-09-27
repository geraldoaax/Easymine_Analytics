import { useState, useEffect, useContext, useMemo } from 'react'
import { Alert, Button, Space, Typography } from 'antd'
import { listAlerts, disableAlert } from './services/api'
import { formatMessage } from 'umi'
import moment from 'moment'
import styles from './index.less'
import { getDefaultDateTimeFormat } from '@/utils/report/tableUtils'
import { FlowContext } from '@/pages/Operation/controls/Flow/contexts/FlowContext'
import { brightness } from '@/utils/brightness'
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
const AlertMessage = ({
  Tag,
  DataHoraInicio,
  Id,
  ControleHoraID,
  Descricao,
  Operador,
  onOk,
  Cor,
}) => {
  return (
    <Alert
      message={
        <Title level={4}>
          {`${formatMessage({
            id: 'operation.occurrence.alert.title',
          })}  ${Tag}`}
        </Title>
      }
      description={
        <div className={styles.container}>
          <DefaultText
            textId="operation.occurrence.alert.msg"
            values={{
              Tag,
              DataHoraInicio: moment(DataHoraInicio)
                .utc(false)
                .format(getDefaultDateTimeFormat()),
              Operador,
              Descricao,
            }}
          />
        </div>
      }
      type="error"
      showIcon
      style={{
        backgroundColor: brightness(Cor, 0.3),
        color: 'white',
        borderColor: brightness(Cor, 0.53),
        borderRadius: '10px',
      }}
      action={
        <Space direction="vertical">
          <Button
            size="small"
            danger
            className={styles.button}
            onClick={() => {
              onOk && onOk(Id, ControleHoraID)
            }}
          >
            OK
          </Button>
        </Space>
      }
    />
  )
}
export const OccurrenceAlert = () => {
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
        console.log('OccurrenceAlert:', error)
      })
  }
  const handleDisableAlert = async (Id, ControleHoraID) => {
    await disableAlert(Id, ControleHoraID)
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
