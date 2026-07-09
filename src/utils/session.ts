const SESSION_COOKIE = 'lakhana_session_id';
const EVENT_LOG_KEY = 'lakhana_event_log';

interface LoggedEvent {
  name: string;
  sessionId: string;
  at: string;
  details?: Record<string, string | number | boolean | null>;
}

export function getSessionId(): string {
  const existing = readCookie(SESSION_COOKIE);
  if (existing) return existing;

  const id = crypto.randomUUID();
  document.cookie = `${SESSION_COOKIE}=${id}; path=/; max-age=2592000; SameSite=Lax`;
  return id;
}

export function logEvent(name: string, details?: LoggedEvent['details']) {
  const event: LoggedEvent = {
    name,
    sessionId: getSessionId(),
    at: new Date().toISOString(),
    details,
  };

  const existing = localStorage.getItem(EVENT_LOG_KEY);
  const events: LoggedEvent[] = existing ? JSON.parse(existing) : [];
  events.push(event);
  localStorage.setItem(EVENT_LOG_KEY, JSON.stringify(events.slice(-100)));
}

function readCookie(name: string): string | null {
  const prefix = `${name}=`;
  const cookie = document.cookie
    .split(';')
    .map((item) => item.trim())
    .find((item) => item.startsWith(prefix));

  return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : null;
}
