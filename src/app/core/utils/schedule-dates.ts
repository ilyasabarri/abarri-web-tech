import { Locale, SchedulerDay } from '../i18n/content.model';

const EN_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const FR_WEEKDAYS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'] as const;

const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;
const FR_MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'] as const;

export function getUpcomingBusinessDays(
  locale: Locale,
  count = 4,
  baseDate: Date = new Date()
): SchedulerDay[] {
  const days: SchedulerDay[] = [];
  const cursor = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());

  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    const weekday = cursor.getDay();
    if (weekday === 0 || weekday === 6) {
      continue;
    }

    const dayNum = cursor.getDate();
    const monthIdx = cursor.getMonth();
    const year = cursor.getFullYear();
    const isoDate = `${year}-${String(monthIdx + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;

    const label = locale === 'fr' ? FR_WEEKDAYS[weekday] : EN_WEEKDAYS[weekday];
    const date =
      locale === 'fr'
        ? `${dayNum} ${FR_MONTHS[monthIdx]}`
        : `${EN_MONTHS[monthIdx]} ${dayNum}`;

    days.push({ label, date, isoDate });
  }

  return days;
}
