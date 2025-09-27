import React, { useEffect, useState } from 'react'
import styles from './index.less'
import { Button, Image, Modal } from 'antd'
import classNames from 'classnames'
import Images from '@/images'
import { isNaNumber } from '@/utils/mathUtils'
import { formatMessage } from 'umi'

const ImageSelectorOptions = ({ value, onChange, type = 'flowFull' }) => {
  const [selectedId, setSelectedId] = useState(null)
  const [options, setOptions] = useState([])

  const handleAutoConfirm = id => {
    setSelectedId(id)
    if (typeof onChange === 'function') {
      onChange(options[id], true)
    }
  }

  const handleChanged = id => {
    setSelectedId(id)
    if (typeof onChange === 'function') {
      onChange(options[id], false)
    }
  }

  const loadData = async () => {
    const options = Images[type] || []
    setOptions(options)
  }

  useEffect(() => {
    loadData(type)
  }, [type])

  useEffect(() => {
    if (value) {
      handleChanged(value)
    }
  }, [value])

  return (
    <div className={styles.option}>
      {options.map((option, index) => {
        return (
          <img
            key={index}
            src={option}
            alt={option}
            className={classNames(
              styles.image,
              selectedId === index ? styles.highlight : null
            )}
            onClick={() => handleChanged(index)}
            onDoubleClick={() => {
              handleAutoConfirm(index)
            }}
          />
        )
      })}
    </div>
  )
}

export const ImageSelector = ({
  value,
  onChange,
  onClose,
  visible,
  type = '3D',
}) => {
  const [selected, setSelected] = useState(null)

  const handleClose = () => {
    if (typeof onClose === 'function') {
      onClose()
    }
  }

  const handleCancel = () => {
    handleClose()
  }

  const handleSubmitted = () => {
    if (typeof onChange === 'function') {
      onChange(selected)
      handleClose()
    }
  }

  const handleForceSubmit = value => {
    if (typeof onChange === 'function') {
      onChange(value)
      handleClose()
    }
  }

  const handleChanged = (value, forceSubmit) => {
    if (forceSubmit) handleForceSubmit(value)
    else setSelected(value)
  }

  useEffect(() => {
    setSelected(value)
  }, [value])

  return (
    <Modal
      width="70vw"
      title={formatMessage({ id: 'imageSelector.title' })}
      open={visible}
      onCancel={handleCancel}
      footer={[
        <Button key="back" onClick={handleCancel}>
          {formatMessage({ id: 'component.titleButton.Return' })}
        </Button>,
        <Button key="submit" type="primary" onClick={handleSubmitted}>
          {formatMessage({ id: 'component.titleButton.Save' })}
        </Button>,
      ]}
    >
      <ImageSelectorOptions
        value={value}
        onChange={handleChanged}
        type={type}
      />
    </Modal>
  )
}
