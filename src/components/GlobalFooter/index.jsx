import React, { useState, useEffect } from 'react'
import { CopyrightOutlined } from '@ant-design/icons'
import classNames from 'classnames'
import styles from './index.less'
import { formatMessage } from 'umi'
import packageJson from '@/../package.json'
import { BUILD_VERSION } from '@/constants'
import { list } from './services/api'
import CarouselContainers from './components/CarouselContainers'

import { usePersistState } from '@/Hooks/usePersistState'

const appVersion = packageJson.version
const today = new Date()
const year = today.getFullYear()

const GlobalFooter = ({ className, links, copyright }) => {
  const [containers, setContainers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const clsString = classNames(styles.globalFooter, className)
  const [showMonitoringBar] = usePersistState(
    'mostrar barra de monitoramento',
    false
  )
  const [refreshTimeMonitoringBar] = usePersistState(
    'tempo de refresh para barra de monitoramento',
    1000
  )

  useEffect(() => {
    const fetchContainers = async () => {
      try {
        setLoading(true)
        const data = await list()
        setContainers(data)
        setError(null)
      } catch (err) {
        setError('Falha ao carregar containers')
        console.error('Erro ao buscar containers:', err)
      } finally {
        setLoading(false)
      }
    }
    if (showMonitoringBar) {
      fetchContainers()
      const interval = setInterval(
        fetchContainers,
        (refreshTimeMonitoringBar > 50 ? refreshTimeMonitoringBar : 60) * 1000
      )

      return () => clearInterval(interval)
    }
  }, [])

  return (
    <footer className={clsString}>
      {/* Componente de Carrossel separado */}
      {showMonitoringBar && (
        <CarouselContainers
          containers={containers}
          loading={loading}
          error={error}
        />
      )}

      {links && (
        <div className={styles.links}>
          {links.map(link => (
            <a
              key={link.key}
              title={link.key}
              target={link.blankTarget ? '_blank' : '_self'}
              href={link.href}
            >
              {link.title}
            </a>
          ))}
        </div>
      )}
      <div className={styles.copyright}>
        Copyright <CopyrightOutlined /> {year} Instale Tecnologia -{' '}
        {formatMessage({ id: 'field.version' })}: {appVersion} -{' '}
        {formatMessage({ id: 'field.build' })}: {BUILD_VERSION}
      </div>
    </footer>
  )
}

export default GlobalFooter
