import React, { memo, useEffect, useState } from 'react'
import { Upload, Modal, message, Button } from 'antd'
import { fetch, Post, fetchImageByRefIDandType } from './services/api'
import _ from 'lodash'

import { LoadingOutlined, PlusOutlined } from '@ant-design/icons'

import styles from './index.less'

function UploadImg({ id = null, type = null }) {
  const [loading, setLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState(false)

  const uploadButton = (
    <div>
      {loading ? <LoadingOutlined /> : <PlusOutlined />}
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  )

  function getBase64(img) {
    const reader = new FileReader()
    reader.addEventListener('load', () => setImageUrl(reader.result))
    reader.readAsDataURL(img)
    setLoading(false)
  }

  async function beforeUpload(file) {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
    if (!isJpgOrPng) {
      message.error('You can only upload JPG/PNG file!')
    }
    const isLt2M = file.size / 1024 / 1024 < 2
    if (!isLt2M) {
      message.error('Image must smaller than 2MB!')
    }
    return isJpgOrPng && isLt2M
  }

  async function handleChange(info) {
    if (info.file.status === 'uploading') {
      setLoading(true)
      return
    }
    if (info.file.status === 'done') {
      await addUrlImg(info.file.name)
      getBase64(info.file.originFileObj)
    }
  }

  async function GetData() {
    const result = await fetchImageByRefIDandType({ refID: id, tipo: type })
    if (_.isArray(result)) {
      setImageUrl(false)
      const value = _.get(result[0], 'UrlImg')

      let directory = ''

      switch (type) {
        case 'FLOW-FULL':
          directory = '/images/flow/equipments/'
          break
        case 'FLOW-EMPTY':
          directory = '/images/flow/equipments/'
          break
        case 'MAP-FULL-OFFLINE':
          directory = '/images/Map/'
          break
        case 'MAP-EMPTY-OFFLINE':
          directory = '/images/Map/'
          break
        case 'MAP-FULL-ONLINE':
          directory = '/images/Map/'
          break
        case 'MAP-EMPTY-ONLINE':
          directory = '/images/Map/'
          break
        case '3D':
          directory = '/images/3d/'
          break
      }

      setImageUrl(`${directory}${value}`)
    }
  }

  async function addUrlImg(nameImg) {
    const result = await Post({ refID: id, tipo: type, urlImg: nameImg })
  }

  // #region effects
  useEffect(() => {
    if (id !== null && type !== null) {
      setImageUrl(false)
      GetData()
    }
  }, [id, type])
  // #endregion

  return (
    <Upload
      name="avatar"
      listType="picture-card"
      className="avatar-uploader"
      showUploadList={false}
      beforeUpload={beforeUpload}
      onChange={handleChange}
    >
      {imageUrl ? (
        <img src={imageUrl} alt="avatar" width="120" />
      ) : (
        uploadButton
      )}
    </Upload>
  )
}

export default memo(UploadImg)
