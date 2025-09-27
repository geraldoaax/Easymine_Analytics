import { Typography } from 'antd'
import { formatMessage } from 'umi'

const { Title } = Typography

export const MapLoading = ({ status }) => {
  const { loading } = status
  return (
    <div>
      {loading && (
        <Title type="warning" level={3}>
          {formatMessage({
            id: 'expressions.loading',
          })}
        </Title>
      )}
    </div>
  )
}
