/**
 * Formate une heure locale en HH:mm (24 h), sans dépendre d'ICU
 * (Hermes ne garantit pas toutes les locales Intl).
 */
export function formatClock(value: number | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return '--:--';
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
}
