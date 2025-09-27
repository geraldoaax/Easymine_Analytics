import { notification, Upload, Typography } from 'antd'
import React, { useState } from 'react'
import { formatMessage } from 'umi'
import { LoadingOutlined, PlusOutlined } from '@ant-design/icons'
import Styles from './index.less'

const { Text } = Typography

const openNotificationWithIcon = (type, returnMessage, returnDescription) => {
  notification[type]({
    message: returnMessage,
    description: returnDescription,
  })
}

const UploadButton = ({ loading }) => (
  <div>
    {loading ? <LoadingOutlined /> : <PlusOutlined />}
    <Text strong className={Styles.uploadButton}>
      {formatMessage({ id: 'occurrence.image.upload' })}
    </Text>
  </div>
)

const getBase64 = img => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.addEventListener('load', () => resolve(reader.result))
    reader.addEventListener('error', error => reject(error))
    reader.readAsDataURL(img)
  })
}

export const ImageUploader = ({
  value,
  onChange,
  disabled = false,
  maxSizeMB = 2,
}) => {
  const [loading, setLoading] = useState(false)

  const dummyRequest = async ({ file, onSuccess }) => {
    setLoading(false)
    setTimeout(() => {
      onSuccess('ok')
    }, 0)
  }

  const handleBeforeUpload = file => {
    const isPng = file.type === 'image/png'
    if (!isPng) {
      openNotificationWithIcon(
        'error',
        formatMessage({ id: 'occurrence.image.png' })
      )
    }
    const isToLarge = file.size / 1024 / 1024 > maxSizeMB
    if (isToLarge) {
      openNotificationWithIcon(
        'error',
        formatMessage({ id: 'occurrence.image.storage' })
      )
    }
    return isPng && !isToLarge
  }

  const handleConvertImage = async file => {
    const base64 = getBase64(file)
      .then(base64 => {
        if (typeof onChange === 'function') onChange(base64, file.name)
      })
      .catch(err =>
        openNotificationWithIcon(
          'error',
          formatMessage({ id: 'occurrence.conversion.validation' }, err)
        )
      )
  }

  const handleChange = async info => {
    if (info.file.status === 'uploading') {
      setLoading(true)
      return
    }

    if (info.file.status === 'done') {
      await handleConvertImage(info.file.originFileObj)
      setLoading(false)
    }

    if (info.file.status === 'error') {
      openNotificationWithIcon(
        'error',
        formatMessage({ id: 'Erro ao enviar imagem' })
      )
    }
  }

  return (
    <Upload
      name="avatar"
      listType="picture-card"
      className="avatar-uploader"
      showUploadList={false}
      disabled={disabled}
      beforeUpload={handleBeforeUpload}
      onChange={handleChange}
      customRequest={dummyRequest}
    >
      {value ? (
        <img
          src={value}
          alt="avatar"
          className={disabled ? Styles.imgDisabled : Styles.img}
        />
      ) : (
        <UploadButton loading={loading} />
      )}
    </Upload>
  )
}

export default ImageUploader
