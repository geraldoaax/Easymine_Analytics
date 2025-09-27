import { Typography } from 'antd'
import { formatMessage } from 'umi'

const { Title } = Typography

export const MapNoData = ({ status, payload }) => {
  const { loading, isReady } = status
  const isEmpty = _.isEmpty(payload)

  return (
    <div>
      {!loading && isReady && isEmpty && (
        <Title type="warning" level={4}>
          {formatMessage({
            id: 'expressions.noData',
          })}
        </Title>
      )}
    </div>
  )
}
