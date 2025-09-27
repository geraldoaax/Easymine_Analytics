import { Typography } from 'antd'

const { Text } = Typography

export const MapError = ({ status }) => {
  const { error } = status
  return <div>{error && <Text type="danger">{error?.message}</Text>}</div>
}
