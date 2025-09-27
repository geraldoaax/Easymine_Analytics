import { Tooltip } from 'antd'
import { formatMessage } from 'umi'

const TrafficLight = ({ goalAchieved }) => {
  const label = formatMessage({
    id: goalAchieved
      ? 'productionManagement.goal.accomplished'
      : 'productionManagement.goal.not.achieved',
  })
  return (
    <Tooltip title={label}>
      <svg width="20" height="20" aria-label={label}>
        <circle
          cx="10"
          cy="10"
          r="9"
          fill={goalAchieved ? '#34f044' : '#f04134'}
          stroke="#222"
          strokeWidth="2"
        />
      </svg>
    </Tooltip>
  )
}

export default TrafficLight
