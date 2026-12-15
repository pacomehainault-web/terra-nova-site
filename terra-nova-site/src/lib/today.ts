import { FOOTER, formatHours } from '../content'

/** Le jour de la semaine à Paris (0 = dimanche), quel que soit le fuseau du visiteur. */
export function parisWeekday(now = new Date()) {
  const name = new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Paris', weekday: 'short' }).format(now)
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(name)
}

/** Les horaires habituels du jour, par exemple « 8 h 15 – 18 h 15 » ou « Fermé ». */
export function todayHours() {
  const day = parisWeekday()
  const row = FOOTER.hours.find((r) => r.days.includes(day))
  return row ? formatHours(row) : ''
}
