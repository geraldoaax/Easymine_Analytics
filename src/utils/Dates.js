import moment from 'moment'
import { formatMessage } from 'umi'

export const getTodayInitialDate = () => {
  let now = moment().utc(getTimezone())
  now.set({ h: 0, m: 0, s: 0 })
  return now
}

export const getTodayFinalDate = () => {
  let now = moment().utc(getTimezone())
  now.set({ h: 23, m: 59, s: 59 })
  return now
}

export const getTodayWithTimeOffset = (
  days = 0,
  hours = 0,
  minutes = 0,
  seconds = 0
) => {
  let now = moment().utc(getTimezone())
  now.subtract({ days, hours: hours, minutes, seconds })
  return now
}

export const createMomentWitoutUtc = date => {
  if (typeof date !== 'string') return date
  const result = moment(date).utc(false)

  return result.isValid() ? result : null
}

export const datePass = date => {
  if (!date?.isValid()) return null
  const diff = moment().diff(date, 'minutes')

  const from =
    diff > 0
      ? formatMessage({ id: 'date.before' })
      : formatMessage({ id: 'date.after' })

  if (diff >= 60 * 24) {
    return `${Math.floor(diff / (60 * 24))} ${formatMessage({
      id: 'date.days',
    })} ${from}`
  } else if (diff >= 60) {
    return `${Math.floor(diff / 60)} ${formatMessage({
      id: 'date.hours',
    })} ${from}`
  } else {
    return `${diff} ${formatMessage({ id: 'date.minutes' })} ${from}`
  }
}

export const localToUtc = date => {
  const d = moment(date)
  if (!d.isValid()) return date
  return d.add(-moment().utcOffset(), 'minutes')
}

export const currentDate = () => {
  return moment()
    .utc(true)
    .format('YYYYMMDD HH:mm:ss')
}

export const getTimezone = () => {
  const currentTimezoneOffset = new Date().getTimezoneOffset()

  const hours = Math.floor(Math.abs(currentTimezoneOffset) / 60)
  const minutes = Math.abs(currentTimezoneOffset) % 60
  const sign = currentTimezoneOffset > 0 ? '-' : '+'
  const timezone = `UTC${sign}${hours
    .toString()
    .padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`

  return timezone
}

export const formatSeconds = seconds => {
  // day, h, m and s
  const days = Math.floor(seconds / (24 * 60 * 60))
  seconds -= days * (24 * 60 * 60)
  const hours = Math.floor(seconds / (60 * 60))
  seconds -= hours * (60 * 60)
  const minutes = Math.floor(seconds / 60)
  seconds -= minutes * 60
  return `${(days > 0 ? `${days}d ` : '') + hours}h ${minutes}m ${seconds}s`
}

export const disableHoursAfterNow = current => {
  const now = moment()
  if (current && current.isSame(now, 'day')) {
    return {
      disabledHours: () => {
        const hours = []
        for (let i = now.hour() + 1; i < 24; i++) {
          hours.push(i)
        }
        return hours
      },
      disabledMinutes: () => {
        if (now.hour() === now.hour()) {
          const minutes = []
          for (let i = now.minute() + 1; i < 60; i++) {
            minutes.push(i)
          }
          return minutes
        }
        return []
      },
      disabledSeconds: () => [],
    }
  }
  return {
    disabledHours: () => [],
    disabledMinutes: () => [],
    disabledSeconds: () => [],
  }
}
