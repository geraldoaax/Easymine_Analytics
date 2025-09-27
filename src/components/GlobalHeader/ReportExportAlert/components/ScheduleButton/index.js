import { ClockCircleOutlined } from '@ant-design/icons'
import { Popover } from 'antd'
import { formatMessage } from 'umi'

export const ScheduleButton = () => {
  return (
    <span style={{ cursor: 'pointer' }}>
      <Popover
        title={formatMessage({ id: 'report.export.alert.schedule' })}
        placement="top"
        trigger="hover"
      >
        <ClockCircleOutlined
          style={{ color: 'yellow', fontSize: 16, marginLeft: 5 }}
        />
      </Popover>
    </span>
  )
}
