import React from 'react'
import { Button } from 'antd'
import { formatMessage, getLocale } from 'umi'
import { CheckOutlined } from '@ant-design/icons'
import styles from './index.less'
import { sendRequestUrl } from '../../api'
import { useSelector } from 'dva'
import { ConfirmYesNo } from '@/components/Dialogs/ConfirmYesNo'
import { openNotificationWithIcon } from '@/utils/notifications'

export const ExportButton = ({
  description,
  type,
  parameters,
  loading,
  disabled,
  ...props
}) => {
  const currentUser = useSelector(state => state.user.currentUser)
  const handleSubmit = async () => {
    const userID = _.get(currentUser, 'UsuarioID')
    const locale = getLocale()

    const ok = await ConfirmYesNo(
      formatMessage({ id: 'message.confirm.export.title' }),
      formatMessage({ id: 'message.confirm.export' })
    )

    if (!ok) return

    const result = await sendRequestUrl({
      userID,
      description,
      type,
      parameters: {
        ...parameters,
        userID,
      },
      locale,
    })

    const message = _.get(result, 'message', null)

    if (message) {
      openNotificationWithIcon(
        message.includes('success') ? 'success' : 'error',
        formatMessage({ id: message })
      )
    }
  }

  return (
    <Button
      data-test-id="search-button"
      className={styles.Button}
      onClick={handleSubmit}
      disabled={disabled}
      loading={loading}
      icon={<CheckOutlined />}
      {...props}
    >
      {formatMessage({ id: 'button.Export' })}
    </Button>
  )
}
