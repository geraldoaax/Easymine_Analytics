import React from 'react'
import { ExclamationCircleOutlined } from '@ant-design/icons'
import { Button, Modal, Space } from 'antd'
import { formatMessage } from 'umi'

const { confirm } = Modal

/**
 * 
 * @param {string} title 
 * @param {string} content 
 * @returns {Promise<boolean>}
 */
export const ConfirmYesNo = async (title, content) => {
  return new Promise((resolve, reject) => {
    confirm({
      title,
      icon: <ExclamationCircleOutlined />,
      content,
      closable: true,
      okText: formatMessage({ id: 'expressions.yes' }),
      // okType: 'secundary',
      cancelText: formatMessage({ id: 'expressions.no' }),

      onOk() {
        resolve(true)
      },

      onCancel() {
        resolve(false)
      },
    })
  }).catch(() => reject(false))
}
