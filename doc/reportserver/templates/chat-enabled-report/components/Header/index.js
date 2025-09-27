import { MessageOutlined } from '@ant-design/icons'
import { Button, Col } from 'antd'
import { FormattedMessage } from 'umi'
import { Filters } from './Filters'

export const Header = ({ onToggleChat, chatVisible }) => {
  return (
    <Col styles={{ width: '100%' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Filters />

        <Button
          type={chatVisible ? 'primary' : 'default'}
          icon={<MessageOutlined />}
          onClick={onToggleChat}
          style={{ marginLeft: 16 }}
        >
          <FormattedMessage id="button.chat" defaultMessage="Chat Análise" />
        </Button>
      </div>
    </Col>
  )
}
