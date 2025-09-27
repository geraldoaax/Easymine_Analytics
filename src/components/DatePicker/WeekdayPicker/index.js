import { Button, Row, Col } from 'antd'
import { useState } from 'react'
import { formatMessage } from 'umi'

const WeekButton = ({ label, value, onClick, checked, disabled }) => {
  const handleClick = () => {
    if (typeof onClick !== 'function') return
    onClick(value)
  }

  return (
    <Button
      style={{ paddingLeft: 10, paddingRight: 10 }}
      onClick={handleClick}
      disabled={disabled}
      type={checked ? 'primary' : 'default'}
    >
      {formatMessage({ id: label })}
    </Button>
  )
}

const WEEKDAYS = [
  { label: 'date.week.sun', value: 0 },
  { label: 'date.week.mon', value: 1 },
  { label: 'date.week.tue', value: 2 },
  { label: 'date.week.wed', value: 3 },
  { label: 'date.week.thu', value: 4 },
  { label: 'date.week.fri', value: 5 },
  { label: 'date.week.sat', value: 6 },
]

export const WeekdayPicker = ({
  value,
  onChange,
  disabled = false,
  multiples = false,
}) => {
  const [weekdays, setWeekdays] = useState(value || [])

  const toggleWeekday = weekday => {
    let newWeekdays = []
    if (multiples) {
      if (weekdays.includes(weekday)) {
        newWeekdays = weekdays.filter(w => w !== weekday)
      } else {
        newWeekdays = [...weekdays, weekday]
      }
    } else {
      newWeekdays = [weekday]
    }

    setWeekdays(newWeekdays)
    if (typeof onChange === 'function') {
      onChange(newWeekdays)
    }
  }

  const isChecked = weekday => {
    return weekdays.includes(weekday)
  }

  return (
    <Row style={{ justifyContent: 'space-between' }}>
      {WEEKDAYS.map(weekday => (
        <WeekButton
          key={weekday.value}
          value={weekday.value}
          label={weekday.label}
          disabled={disabled}
          onClick={toggleWeekday}
          checked={isChecked(weekday.value)}
        />
      ))}
    </Row>
  )
}
