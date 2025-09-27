import React from 'react'
import { Tag } from 'antd'
import styles from './index.less'
import { formatMessage } from 'umi'

const CarouselContainers = ({ containers, loading, error }) => {
  // Calcula a duração da animação baseado no número de containers
  const getAnimationDuration = () => {
    const baseDuration = 5 // segundos por container
    return containers.length * baseDuration
  }

  const getStatusColor = status => {
    // Adicione uma verificação para garantir que status existe
    if (!status || typeof status !== 'string') {
      return '#27ae60'; // Cor padrão caso status seja inválido
    }
    return status.toLowerCase().includes('exited') ? '#e74c3c' : '#27ae60';
  }

  return (
    <div className={styles.containerCarousel}>
      {loading ? (
        <div className={styles.carouselItem}>
          {formatMessage({ id: 'microsservices.carrousel.items.loading' })}
        </div>
      ) : error ? (
        <div className={styles.carouselItem}>{error}</div>
      ) : containers.length > 0 ? (
        <div
          className={styles.carouselTrack}
          style={{
            animationDuration: `${getAnimationDuration()}s`,
          }}
        >
          {/* Renderiza os containers duas vezes para criar um loop contínuo */}
          {[...containers, ...containers].map((container, index) => (
            <div
              key={`${container.containerId}-${index}`}
              className={styles.carouselItem}
            >
              <Tag color={getStatusColor(container.status)}>
                {container.names}
              </Tag>
              <span className={styles.containerInfo}>
                Status: {container.status}
              </span>
              <span className={styles.containerInfo}>|</span>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.carouselItem}>
          {formatMessage({ id: 'microsservices.carrousel.items.loaded.none' })}
        </div>
      )}
    </div>
  )
}

export default CarouselContainers
