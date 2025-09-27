import { EnvironmentFilled } from '@ant-design/icons'
import { Divider } from 'antd'
import { formatMessage } from 'umi'

export const LookMapButton = ({ record, onClick }) => {
  return (
    <span>
      <a
        onClick={() => {
          onClick && onClick(record)
        }}
      >
        {/* {formatMessage({ id: 'title.speedAnomalys.lookMap' })}{' '} */}
        <EnvironmentFilled /> {record.name}
      </a>
      <Divider type="vertical" />
    </span>
  )
}
