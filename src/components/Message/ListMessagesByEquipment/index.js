/* eslint-disable consistent-return */
import React, { memo, useEffect, useState } from 'react'
import { useSelector } from 'dva'
import InfiniteScroll from 'react-infinite-scroller'
import _ from 'lodash'
import { Button, Input, List, message, Spin, notification } from 'antd'
import { formatMessage } from 'umi'
// import socketInstance from '@/services/socket'
import moment from 'moment'
import socket from '@/services/socket'
import CardComment from '@/components/Message/ListMessagesByEquipment/components/CardComment'
import {
  listMessagesByEquipment,
  sendMessage,
  readMessages,
} from './services/apis'

import styles from './index.less'

function ListMessagesByEquipment({ idEquip }) {
  const [messagesEquipment, setMessagesEquipment] = useState([])
  const [value, setValue] = useState('')
  const [loadingMessages, setLoadingMessages] = useState(false)
  const [buttonLoading, setButtonLoading] = useState(false)
  const [hasMoreMessages, setHasMoreMessages] = useState(true)
  const [loadingDrawer, setLoadingDrawer] = useState(false)
  const currentUser = useSelector(state => state.user.currentUser)

  const openNotificationWithIcon = (type, description) => {
    notification[type]({
      key: 'notification-message',
      message: 'Nova mensagem!',
      description,
    })
  }

  function onInputMessage(e) {
    setValue(e.target.value)
    // readMessages({ EquipamentoID: idEquip });
  }

  async function postMessage() {
    if (idEquip) {
      setButtonLoading(true)
      if (value !== '') {
        const data = {
          EquipamentoID: idEquip,
          Descricao: value,
          Lida: 0,
          DataEnvio: moment().format('YYYY-MM-DD HH:mm:ss.SSS'),
          MensagemTipoID: 2,
          FrenteID: null,
          DataExpiracao: null,
          DataExclusao: null,
          MensagemStatusID: 1,
          OcorrenciaID: null,
          ControleHoraID: null,
        }

        setMessagesEquipment(prev => [
          ...prev,
          {
            ...data,
            LogUserEnvio: currentUser.Nome,
            Tipo: 'CONTROLE',
            Status: 'ENVIADA',
          },
        ])
        await sendMessage({ ...data, LogUserEnvio: currentUser.Nome })
        moveToBottom()
      }
      setButtonLoading(false)

      setValue('')
    }
  }

  async function loadData(id) {
    if (id) {
      setMessagesEquipment([])
      setHasMoreMessages(false)
      setLoadingMessages(true)
      setLoadingDrawer(true)

      const messages = await listMessagesByEquipment({ EquipamentoID: id })
      if (messages) {
        await readMessages({ EquipamentoID: id })
        setLoadingDrawer(false)

        const orderedMessages = _.sortBy(messages, o => o.DataEnvio)
        setMessagesEquipment(orderedMessages)
        setLoadingMessages(false)

        moveToBottom()
      }
    }
  }

  function moveToBottom() {
    setTimeout(() => {
      const scrollBottom = document.querySelector('#scrollBottom')
      if (scrollBottom) {
        scrollBottom.scrollTop =
          scrollBottom.scrollHeight - scrollBottom.clientHeight
      }
    }, 200)
  }

  async function onMessageReceived(messages) {
    if (!_.isArray(messages) || messages.length === 0) return

    const messageItem = messages[0]

    if (parseInt(idEquip, 0) === parseInt(messageItem.EquipamentoID, 0)) {
      await setMessagesEquipment(prev => [...prev, ...messages])
      openNotificationWithIcon('info', messageItem.Descricao)
      await readMessages({ EquipamentoID: messageItem.EquipamentoID })
      if (idEquip) {
        setTimeout(() => {
          loadData(idEquip)
        }, 3000)
      }
      return moveToBottom()
    }
  }

  useEffect(() => {
    if (idEquip && idEquip !== 0) {
      socket.off('MESSAGE_RECEIVE', onMessageReceived)

      if (idEquip) loadData(idEquip)
      socket.on('MESSAGE_RECEIVE', onMessageReceived)

      return () => socket.off('MESSAGE_RECEIVE', onMessageReceived)
    }
  }, [idEquip])

  function handleInfiniteOnLoadMessages() {
    if (messagesEquipment.length > 14) {
      message.warning('Não há Mensagens')
      setHasMoreMessages(false)
      setLoadingMessages(false)
    }
  }

  return (
    <>
      {loadingDrawer ? (
        <div className={styles.LoadingDrawerContainer}>
          <Spin size="large" />
        </div>
      ) : (
        <>
          <InfiniteScroll
            initialLoad={false}
            pageStart={0}
            loadMore={handleInfiniteOnLoadMessages}
            hasMore={!loadingMessages && hasMoreMessages}
            useWindow={false}
          >
            <List
              id="scrollBottom"
              className={styles.element}
              style={{ height: '80vh', overflowY: 'scroll' }}
              dataSource={messagesEquipment}
              renderItem={item => (
                <div
                  className={
                    item.Tipo === 'CONTROLE'
                      ? styles.cardPositionRight
                      : styles.cardPositionLeft
                  }
                >
                  <CardComment
                    load={loadingMessages}
                    content={item.Descricao}
                    user={item.LogUserEnvio}
                    sentDate={item.DataEnvio}
                    read={item.Lida}
                    status={item.Status}
                  />
                </div>
              )}
            >
              {loadingMessages && hasMoreMessages && (
                <div className={styles.demoloadingcontainer}>
                  <Spin />
                </div>
              )}
            </List>
          </InfiniteScroll>
          <div className={styles.inputContainer}>
            <Input
              value={value}
              placeholder={formatMessage({
                id: 'message.input.placeholder.message',
              })}
              type="text"
              onChange={onInputMessage}
              onPressEnter={postMessage}
            />
            <Button
              type="primary"
              size="default"
              loading={buttonLoading}
              onClick={postMessage}
            >
              {formatMessage({ id: 'message.button.send' })}
            </Button>
          </div>
        </>
      )}
    </>
  )
}

export default memo(ListMessagesByEquipment)
