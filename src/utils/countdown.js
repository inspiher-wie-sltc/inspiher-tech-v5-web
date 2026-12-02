export function getSessionTarget(session) {
  if (!session?.date) return null;

  const date = String(session.date).trim();
  if (date.includes('T')) return date;

  const time = String(session.startTime || '00:00').trim();
  let timezone = String(session.timezone || '').trim();
  if (/^[+-]\d{4}$/.test(timezone)) {
    timezone = `${timezone.slice(0, 3)}:${timezone.slice(3)}`;
  }
  if (timezone && !/^(?:Z|[+-]\d{2}:\d{2})$/i.test(timezone)) timezone = '';

  const target = `${date}T${time}${timezone}`;
  return Number.isFinite(new Date(target).getTime()) ? target : null;
}

export function getCountdownParts(milliseconds) {
  const seconds = Math.max(0, Math.floor(milliseconds / 1000));
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor((seconds % 86400) / 3600),
    minutes: Math.floor((seconds % 3600) / 60),
    seconds: seconds % 60,
  };
}
