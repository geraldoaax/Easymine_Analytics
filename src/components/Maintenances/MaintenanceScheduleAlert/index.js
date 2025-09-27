import { useState, useEffect } from 'react'
import { Alert, Button, Space, Typography } from 'antd'
import { listAlerts, disableAlert } from './services/api'
import { formatMessage } from 'umi'
import moment from 'moment'
import styles from './index.less'

const { Text, Title } = Typography

const DefaultText = ({ textId }) => {
  return (
    <Text className={styles.defaultText}>{formatMessage({ id: textId })}</Text>
  )
}

const HighlightText = ({ text }) => {
  return (
    <Text strong className={styles.highlightText}>
      {text}
    </Text>
  )
}

const RegressiveTimerText = ({ targetDateTime }) => {
  const [text, setText] = useState('')

  useEffect(() => {
    const id = setInterval(() => {
      const now = moment().utc(true)
      const end = moment(targetDateTime).utc(false)
      const duration = moment.duration(end.diff(now))
      const hours = duration.hours()
      const minutes = duration.minutes()

      if (duration.asSeconds() <= 0) {
        clearInterval(id)
        setText('')
        return
      }

      let text = ''
      text = text + (hours > 0 ? `${hours}h ` : '')
      text = text + (minutes > 0 ? `${minutes}m ` : '')
      setText(`[ ${text.trim()} ]`)
    }, 30000)
    return () => clearInterval(id)
  }, [targetDateTime])

  return <HighlightText text={text} />
}

const AlertMessage = ({
  Tag,
  DataInicio,
  DataFim,
  Servico,
  DescricaoServicos,
  ManutencaoProgramacaoID,
  onOk,
}) => {
  return (
    <Alert
      message={
        <Title level={4}>
          {`${formatMessage({
            id: 'maintenance.schedule.alert.title',
          })}  ${Tag}`}
        </Title>
      }
      description={
        <div className={styles.container}>
          <DefaultText textId="maintenance.schedule.alert.msg1" />
          <HighlightText text={Tag} />
          <DefaultText textId="maintenance.schedule.alert.msg2" />
          <HighlightText
            text={moment(DataInicio)
              .utc(false)
              .format('DD/MM/YYYY HH:mm')}
          />
          <RegressiveTimerText targetDateTime={DataInicio} />
          <DefaultText textId="maintenance.schedule.alert.msg3" />
          <HighlightText
            text={moment(DataFim)
              .utc(false)
              .format('DD/MM/YYYY HH:mm')}
          />

          <DefaultText textId="maintenance.schedule.alert.msg4" />
          <HighlightText text={Servico} />
          <DefaultText textId="." />
          {DescricaoServicos ? (
            <HighlightText text={DescricaoServicos} />
          ) : null}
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
              onOk && onOk(ManutencaoProgramacaoID)
            }}
          >
            OK
          </Button>
        </Space>
      }
    />
  )
}

export const MaintenanceScheduleAlert = () => {
  const [alerts, setAlerts] = useState([])

  const loadData = async () => {
    listAlerts()
      .then(response => {
        if (!_.isArray(response)) {
          return setAlerts([])
        }

        setAlerts(response)
      })
      .catch(error => {
        console.log('MaintenanceScheduleAlert:', error)
      })
  }

  const handleDisableAlert = async ManutencaoProgramacaoID => {
    await disableAlert(ManutencaoProgramacaoID)
    loadData()
  }

  useEffect(() => {
    loadData()
    const id = setInterval(() => {
      loadData()
    }, 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <Space
      direction="vertical"
      style={{
        width: '100%',
      }}
    >
      {alerts.map((alert, index) => (
        <AlertMessage {...alert} key={index} onOk={handleDisableAlert} />
      ))}
    </Space>
  )
}
