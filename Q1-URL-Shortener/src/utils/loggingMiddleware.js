export const loggingMiddleware = (store) => (next) => (action) => {
  const start = Date.now()
  const result = next(action)
  const end = Date.now()
  try {
    const entry = {
      time: new Date().toISOString(),
      type: action.type,
      durationMs: end - start,
    }
    const raw = localStorage.getItem('appLogs')
    const arr = raw ? JSON.parse(raw) : []
    arr.push(entry)
    localStorage.setItem('appLogs', JSON.stringify(arr))
  } catch {}
  return result
}


