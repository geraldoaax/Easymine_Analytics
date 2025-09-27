import React, { memo, useEffect, useState, useContext } from 'react'
import { Upload, Modal, message, Button, notification } from 'antd'
import _ from 'lodash'

import { LoadingOutlined, PlusOutlined } from '@ant-design/icons'
import { Post } from './services/api'

import styles from './index.less'

import { formatMessage } from 'umi'

// #region import do ContextApi
import { OccurrenceContext } from '@/pages/Operation/registers/Occurrences/contexts/OccurrenceContext'

function UploadImgOccurrence({ id = null }) {
  const [loading, setLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState(false)
  const appcontext = useContext(OccurrenceContext)

  const dummyRequest = async ({ file, onSuccess }) => {
    const urlImage = await getBase64(file)
    const result = await addUrlImg(urlImage)
    setImageUrl(urlImage)
    setLoading(false)
    setTimeout(() => {
      onSuccess('ok')
    }, 0)
  }

  const openNotificationWithIcon = (
    type,
    returnMenssage,
    returnDescription
  ) => {
    notification[type]({
      message: returnMenssage,
      description: returnDescription,
    })
  }

  const uploadButton = (
    <div>
      {loading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  )

  function getBase64(img) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.addEventListener('load', () => resolve(reader.result))
      reader.readAsDataURL(img)
    })
  }

  async function beforeUpload(file) {
    const isPng = file.type === 'image/png'
    if (!isPng) {
      openNotificationWithIcon(
        'error',
        formatMessage({ id: 'occurrence.image.png' })
      )
    }
    const isLt2M = file.size / 1024 / 1024 < 2
    if (!isLt2M) {
      formatMessage({ id: 'occurrence.image.png' })
    }
    return isPng && isLt2M
  }

  async function handleChange(info) {
    if (info.file.status === 'uploading') {
      setLoading(true)
      return
    }
    if (info.file.status === 'done') {
      const hash = await getBase64(info.file.originFileObj)
      const result = await addUrlImg(hash)
      setImageUrl(hash)
      setLoading(false)
    }
  }

  async function GetData() {
    const Img = _.get(appcontext.record, 'Imagem')
    if (!Img) {
      setImageUrl(null)
      return
    }
    const base64String = new Buffer.from(Img).toString('base64')
    setImageUrl(`data:image/png;base64,${base64String}`)
  }

  // function reverseBase64(hash) {
  //   const hexConverted = hash.split(',')[1]
  //   const hexToBuffer = new Buffer.from(hexConverted)
  //   return hexToBuffer
  // }

  async function addUrlImg(Image) {
    const result = await Post({ Image, OccurrenceID: id })
    appcontext.handleRefresh()
    return result
  }

  // #region effects
  useEffect(() => {
    if (id !== null) {
      GetData()
    }
  }, [id])
  // #endregion

  return (
    <Upload
      name="avatar"
      listType="picture-card"
      className="avatar-uploader"
      showUploadList={false}
      beforeUpload={beforeUpload}
      onChange={handleChange}
      customRequest={dummyRequest}
      //action="//jsonplaceholder.typicode.com/posts"
    >
      {imageUrl ? (
        <img src={imageUrl} alt="avatar" width="120" />
      ) : (
        uploadButton
      )}
    </Upload>
  )
}

export default memo(UploadImgOccurrence)
