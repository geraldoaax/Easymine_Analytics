import { memo, useContext, useEffect, useRef, useState } from 'react'
import { Button, Row, Select, Form } from 'antd'
import { ClockCircleFilled, SearchOutlined } from '@ant-design/icons'
import { formatMessage } from 'umi'
import styles from './index.less'

import { OperationalEfficiencyContext } from '../../contexts/OperationalEfficiencyContext'

function Filters() {
  const appContext = useContext(OperationalEfficiencyContext)
  const { resetData, loading, Search } = appContext

  const [selectedInterval, setSelectedInterval] = useState(300000) // 5 minutos em milissegundos
  const [timeLeft, setTimeLeft] = useState(300000)
  const intervalRef = useRef(null)
  const timerRef = useRef(null)

  // Função para formatar o tempo restante
  const formatTime = ms => {
    const totalSeconds = Math.floor(ms / 1000)
    const min = Math.floor(totalSeconds / 60)
    const sec = totalSeconds % 60

    const minLabel = min
      ? `${min} ${formatMessage({
          id:
            min > 1
              ? 'operationalEfficiency.field.minutes'
              : 'operationalEfficiency.field.minute',
        })}`
      : ''

    const andLabel = min
      ? formatMessage({ id: 'operationalEfficiency.field.and' })
      : ''

    const secLabel = `${sec} ${formatMessage({
      id:
        sec > 1
          ? 'operationalEfficiency.field.seconds'
          : 'operationalEfficiency.field.second',
    })}`

    return String(`${minLabel} ${andLabel} ${secLabel}`).replace(/\s+/g, ' ')
  }

  // Função para buscar dados e resetar o timer
  const fetchData = () => {
    if (!loading) {
      Search()
      resetInterval()
    }
  }

  // Função para resetar o intervalo
  const resetInterval = () => {
    setTimeLeft(selectedInterval)
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (timerRef.current) clearInterval(timerRef.current)
    startInterval()
  }

  // Inicia o intervalo de busca e timer
  const startInterval = () => {
    intervalRef.current = setInterval(() => {
      Search()
      setTimeLeft(selectedInterval)
    }, selectedInterval)
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => (prev > 1000 ? prev - 1000 : 0))
    }, 1000)
  }

  useEffect(() => {
    // Sempre que o intervalo mudar, reinicia o timer e o tempo restante
    setTimeLeft(selectedInterval)
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (timerRef.current) clearInterval(timerRef.current)
    startInterval()
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [selectedInterval])

  useEffect(Search, [])

  async function filterClear() {
    await resetData()
    setSelectedInterval(300000) // Reseta para 5 minutos
  }

  const handleSearch = () => {
    fetchData()
  }

  const updateTimeOptions = [
    {
      label: formatMessage({ id: 'operationalEfficiency.filter.update.1min' }),
      value: 60 * 1000, // 1 minuto em milissegundos
    },
    {
      label: formatMessage({ id: 'operationalEfficiency.filter.update.3min' }),
      value: 3 * 60 * 1000, // 3 minutos em milissegundos
    },
    {
      label: formatMessage({ id: 'operationalEfficiency.filter.update.5min' }),
      value: 5 * 60 * 1000, // 5 minutos em milissegundos
    },
  ]

  return (
    <div className={styles.filtersContainer}>
      <Row className={styles.row}>
        <Form layout="vertical">
          <Form.Item
            label={formatMessage({
              id: 'operationalEfficiency.label.update.interval',
            })}
          >
            <Select
              style={{ minWidth: 115 }}
              options={updateTimeOptions}
              value={selectedInterval}
              onChange={setSelectedInterval}
            />
          </Form.Item>
        </Form>
        <Button
          className={styles.searchButton}
          onClick={handleSearch}
          loading={loading}
          htmlType="submit"
          icon={<SearchOutlined />}
        >
          {loading
            ? formatMessage({ id: 'button.Updating' })
            : formatMessage({ id: 'button.Update' })}
        </Button>
      </Row>
      <Row justify="space-between" align="middle">
        <div className={styles.nextUpdate}>
          <ClockCircleFilled />
          <span>
            {formatMessage(
              { id: 'operationalEfficiency.label.nextUpdate' },
              { time: formatTime(timeLeft) }
            )}
          </span>
        </div>

        <div className={styles.resetButton}>
          <a onClick={filterClear}>
            {formatMessage({ id: 'dashboard.filter.clear' })}
          </a>
        </div>
      </Row>
    </div>
  )
}

export default memo(Filters)
