import { schedule } from '../data/site'

export type OpenState = { open: boolean; text: string }

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const hourLabel = (h: number) => `${h % 12 || 12} ${h < 12 ? 'AM' : 'PM'}`

// Day and hour at the clinic, whatever time zone the visitor is in.
function clinicNow(now: Date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: schedule.timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  return { day: WEEKDAYS.indexOf(get('weekday')), minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export function openStatus(now: Date): OpenState {
  const { day, minutes } = clinicNow(now)
  const { openHour, closeHour, openDays } = schedule
  const opensAt = hourLabel(openHour)
  if (openDays.includes(day)) {
    if (minutes < openHour * 60) return { open: false, text: `Opens today at ${opensAt}` }
    if (minutes < closeHour * 60) return { open: true, text: `Open now · until ${hourLabel(closeHour)}` }
  }
  for (let ahead = 1; ahead <= 7; ahead++) {
    const next = (day + ahead) % 7
    if (openDays.includes(next)) {
      return { open: false, text: `Closed · opens ${ahead === 1 ? 'tomorrow' : DAY_NAMES[next]} at ${opensAt}` }
    }
  }
  return { open: false, text: 'Closed' }
}

