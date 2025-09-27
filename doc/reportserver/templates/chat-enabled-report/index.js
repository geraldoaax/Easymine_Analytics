import { Layout } from 'antd'
import { memo, useState } from 'react'

import { Title } from '@/components/report/Title'
import { ChatPanel } from './components/ChatPanel'
import { Container } from './components/Container'
import { Header } from './components/Header'
import { ReportProvider } from './Context/ReportContext'
import { Data } from './Data'

import { CHAT_PANEL_CONFIG, TITLE_ID } from './Settings/Constants'

const { Content, Sider } = Layout

// Template principal do relatório RS com Chat/LLM
export default memo(() => {
  const [chatVisible, setChatVisible] = useState(false)
  const [chatWidth, setChatWidth] = useState(CHAT_PANEL_CONFIG.width)

  return (
    <ReportProvider>
      <Title id={TITLE_ID} />
      <Layout style={{ minHeight: '100vh' }}>
        <Content>
          <Container>
            <Header
              onToggleChat={() => setChatVisible(!chatVisible)}
              chatVisible={chatVisible}
            />
            <Data />
          </Container>
        </Content>

        {chatVisible && (
          <Sider
            width={chatWidth}
            theme="light"
            style={{
              minWidth: CHAT_PANEL_CONFIG.minWidth,
              maxWidth: CHAT_PANEL_CONFIG.maxWidth,
            }}
          >
            <ChatPanel
              onClose={() => setChatVisible(false)}
              onResize={setChatWidth}
            />
          </Sider>
        )}
      </Layout>
    </ReportProvider>
  )
})
