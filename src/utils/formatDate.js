export function formatDateFromTimestamp(timestamp) {
  if (timestamp == null) return "";

  let ts = Number(timestamp);
  if (Number.isNaN(ts)) return "";

  // seconds → ms
  if (ts < 1e12) {
    ts = ts * 1000;
  }

  const date = new Date(ts);
  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString();
}
