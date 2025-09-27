import React, { memo } from 'react'
import { UserOutlined } from '@ant-design/icons'
import { Typography, Avatar } from 'antd'
import moment from 'moment'
import styles from './index.less'
import { ParsedText } from '@/components/ParsedText'
import { parsePatterns } from './patterns'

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
          // <Text>{props.content}</Text>
          <ParsedText className={'ant-typography'} parse={parsePatterns}>
            {`${props.content || ''}`}
          </ParsedText>
        )}
        <div className={styles.messageStatusContainer}>
          <Text style={{ fontSize: '12px', color: '#909090' }}>
            {`${moment.utc(props.sentDate).format('L')} ${moment
              .utc(props.sentDate)
              .format('LTS')} `}
          </Text>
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
