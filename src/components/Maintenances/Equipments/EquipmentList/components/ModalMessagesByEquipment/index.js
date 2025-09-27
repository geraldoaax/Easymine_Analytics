/* eslint-disable consistent-return */
import React, { memo, useEffect, useState } from 'react'
import InfiniteScroll from 'react-infinite-scroller'
import _ from 'lodash'
import { Button, Drawer, Input, List, message, Spin, notification } from 'antd'
import { formatMessage } from 'umi'
import { useSelector, useDispatch } from 'dva'
// import socketInstance from '@/services/socket'
import moment from 'moment'
import socket from '@/services/socket'
import {
  listMessagesByEquipment,
  sendMessage,
  readMessages,
} from './services/apis'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import model from './models/modal-messages-by-equipment-model'

import CardComment from './components/CardComment'
import styles from './index.less'

function ModalMessagesByEquipment() {
  const dispatch = useDispatch()

  const visible = useSelector(state => state[model.namespace].visible)

  const idEquip = useSelector(
    state =>
      state[
        'modules/Operation/components/ModalMessageEquipment/components/ModalMessagesByEquipment'
      ].idEquip
  )

  const [messagesEquipment, setMessagesEquipment] = useState([])
  const [value, setValue] = useState('')
  const [loadingMessages, setLoadingMessages] = useState(false)
  const [buttonLoading, setButtonLoading] = useState(false)
  const [hasMoreMessages, setHasMoreMessages] = useState(true)
  const [loadingDrawer, setLoadingDrawer] = useState(false)

  function onClose() {
    dispatch(closeMessages())
  }

  function onInputMessage(e) {
    setValue(e.target.value)
  }

  async function postMessage() {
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
      await setMessagesEquipment(prev => [
        ...prev,
        { ...data, LogUserEnvio: 'ADMIN', Tipo: 'CONTROLE', Status: 'ENVIADA' },
      ])
      await sendMessage(data)
      moveToBottom()
    }
    setButtonLoading(false)

    setValue('')
  }

  async function loadData(id) {
    setMessagesEquipment([])
    setHasMoreMessages(false)
    setLoadingMessages(true)
    setLoadingDrawer(true)

    const messages = await listMessagesByEquipment({ EquipamentoID: id })
    if (messages) {
      await readMessages({ EquipamentoID: id })
      setLoadingDrawer(false)

      await setMessagesEquipment(messages)
      setLoadingMessages(false)

      moveToBottom()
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
      return moveToBottom()
    }

    notification.open({
      key: `notification-message-${messageItem.EquipamentoID}`,
      message: `${_.get(messageItem, 'Equipamento.TagPrefixo')} ${_.get(
        messageItem,
        'Equipamento.TagNumero'
      )}`,
      description: messageItem.Descricao,
      duration: 3,
      onClick: () => dispatch(openMessages(messageItem.EquipamentoID)),
    })
  }

  useEffect(() => {
    socket.off('MESSAGE_RECEIVE', onMessageReceived)

    if (idEquip) loadData(idEquip)
    socket.on('MESSAGE_RECEIVE', onMessageReceived)

    return () => socket.off('MESSAGE_RECEIVE', onMessageReceived)
  }, [idEquip])

  function handleInfiniteOnLoadMessages() {
    if (messagesEquipment.length > 14) {
      message.warning('Não há Mensagens')
      setHasMoreMessages(false)
      setLoadingMessages(false)
    }
  }

  return (
    <Drawer
      title={formatMessage({ id: 'message.drawer.messages.title' })}
      width={350}
      onClose={onClose}
      visible={visible}
    >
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
          </div>{' '}
        </>
      )}
    </Drawer>
  )
}

export default memo(ModalMessagesByEquipment)

export function closeMessages() {
  return {
    type: `${model.namespace}/closeModal`,
  }
}

export function openMessages(equipmentId) {
  return {
    type: `${model.namespace}/openModal`,
    payload: equipmentId,
  }
}
