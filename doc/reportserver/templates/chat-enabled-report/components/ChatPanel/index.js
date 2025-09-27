import {
  ClearOutlined,
  CloseOutlined,
  RobotOutlined,
  SendOutlined,
  UserOutlined,
} from '@ant-design/icons'
import {
  Avatar,
  Button,
  Card,
  Divider,
  Input,
  List,
  Space,
  Spin,
  Typography,
} from 'antd'
import { useContext, useEffect, useRef, useState } from 'react'
import { FormattedMessage } from 'umi'
import { ReportContext } from '../../Context/ReportContext'
import { useLLMIntegration } from '../../hooks/useLLMIntegration'

const { TextArea } = Input
const { Text, Title } = Typography

export const ChatPanel = ({ onClose, onResize }) => {
  const [inputMessage, setInputMessage] = useState('')
  const messagesEndRef = useRef(null)
  const {
    chatHistory,
    chatLoading,
    addChatMessage,
    clearChatHistory,
    reportData,
    getFiltersContext,
    chatConfig,
  } = useContext(ReportContext)

  const { sendMessage } = useLLMIntegration()

  // Auto scroll para a última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    // Adiciona mensagem do usuário
    addChatMessage(inputMessage, true)
    setInputMessage('')

    try {
      // Envia para o LLM com contexto do relatório
      const response = await sendMessage(inputMessage, {
        reportData,
        filters: getFiltersContext(),
        config: chatConfig,
      })

      // Adiciona resposta do LLM
      addChatMessage(response, false)
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error)
      addChatMessage(
        'Desculpe, ocorreu um erro ao processar sua mensagem.',
        false
      )
    }
  }

  const handleKeyPress = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <Card
      title={
        <Space>
          <RobotOutlined />
          <Title level={5} style={{ margin: 0 }}>
            <FormattedMessage
              id="chat.title"
              defaultMessage="Análise Inteligente"
            />
          </Title>
        </Space>
      }
      extra={
        <Space>
          <Button
            size="small"
            icon={<ClearOutlined />}
            onClick={clearChatHistory}
            title="Limpar conversa"
          />
          <Button
            size="small"
            icon={<CloseOutlined />}
            onClick={onClose}
            title="Fechar chat"
          />
        </Space>
      }
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
      bodyStyle={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '12px',
      }}
    >
      {/* Lista de mensagens */}
      <div style={{ flex: 1, overflowY: 'auto', marginBottom: 16 }}>
        <List
          dataSource={chatHistory}
          renderItem={item => (
            <List.Item style={{ padding: '8px 0', border: 'none' }}>
              <div style={{ width: '100%' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: item.isUser ? 'flex-end' : 'flex-start',
                    marginBottom: 4,
                  }}
                >
                  <Avatar
                    size="small"
                    icon={item.isUser ? <UserOutlined /> : <RobotOutlined />}
                    style={{
                      backgroundColor: item.isUser ? '#1890ff' : '#52c41a',
                      marginRight: item.isUser ? 0 : 8,
                      marginLeft: item.isUser ? 8 : 0,
                      order: item.isUser ? 2 : 1,
                    }}
                  />
                </div>
                <div
                  style={{
                    backgroundColor: item.isUser ? '#e6f7ff' : '#f6ffed',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    marginLeft: item.isUser ? '20%' : 0,
                    marginRight: item.isUser ? 0 : '20%',
                  }}
                >
                  <Text style={{ fontSize: '14px' }}>{item.message}</Text>
                  <div
                    style={{ fontSize: '12px', color: '#999', marginTop: 4 }}
                  >
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </List.Item>
          )}
        />
        <div ref={messagesEndRef} />
      </div>

      <Divider style={{ margin: '8px 0' }} />

      {/* Input de mensagem */}
      <div>
        <TextArea
          value={inputMessage}
          onChange={e => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Digite sua pergunta sobre os dados..."
          autoSize={{ minRows: 2, maxRows: 4 }}
          disabled={chatLoading}
        />
        <div style={{ marginTop: 8, textAlign: 'right' }}>
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || chatLoading}
            loading={chatLoading}
          >
            <FormattedMessage id="button.send" defaultMessage="Enviar" />
          </Button>
        </div>
      </div>

      {chatLoading && (
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <Spin size="small" />
          <Text style={{ marginLeft: 8, fontSize: '12px' }}>
            <FormattedMessage
              id="chat.thinking"
              defaultMessage="Analisando..."
            />
          </Text>
        </div>
      )}
    </Card>
  )
}
