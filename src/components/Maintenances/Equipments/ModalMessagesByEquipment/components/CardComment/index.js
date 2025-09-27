import React, { memo } from 'react'
import { UserOutlined } from '@ant-design/icons'
import { Typography, Avatar } from 'antd'
import styles from './index.less'

const { Text } = Typography

function CardComment(props) {
  return (
    <div className={styles.messageContainer}>
      <div className={styles.avatarContainer}>
        <Avatar className={styles.avatar} icon={<UserOutlined />} />
        <p>{props.user}</p>
      </div>
      <div className={styles.cardContent}>
        {props.Status === 'EXCLUIDA' ? (
          <Text delete>{props.content}</Text>
        ) : (
          <Text>{props.content}</Text>
        )}
        <div className={styles.messageStatusContainer}>
          <p>{props.sentDate}</p>
          {props.status === 'ENVIADA' ? (
            <img
              height="10"
              // src="https://i.ya-webdesign.com/images/checkmark-clipart-double-check-1.png"
              src="/images/clipart/check_sended.png"
              alt="doublecheck"
            />
          ) : null}
          {props.status === 'OK' ? (
            <img
              height="10"
              // src="https://www.pngkey.com/png/full/82-827957_vector-free-stock-check-clipart-double-free-on.png"
              src="/images/clipart/check_ok.png"
              alt="doublecheck"
            />
          ) : null}
          {props.status === 'EXPIRADA' ? (
            <img
              height="10"
              // src="https://www.pngkey.com/png/full/82-827957_vector-free-stock-check-clipart-double-free-on.png"
              src="/images/clipart/check_expired.png"
              alt="doublecheck"
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default memo(CardComment)
