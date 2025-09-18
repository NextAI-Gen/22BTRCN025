import { useParams, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useMemo } from 'react'
import { incrementClick } from '../slices/urlsSlice.js'
import { recordClick } from '../slices/clicksSlice.js'

export default function RedirectRoute() {
  const { code } = useParams()
  const dispatch = useDispatch()
  const item = useSelector((s) => s.urls.items.find((i) => i.code === code))

  const expired = useMemo(() => (item ? Date.now() > item.expiresAt : false), [item])

  useEffect(() => {
    if (!item || expired) return
    dispatch(incrementClick(code))
    dispatch(
      recordClick({
        code,
        timestamp: Date.now(),
        source: document.referrer || 'direct',
        location: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }),
    )
    window.location.replace(item.longUrl)
  }, [item, expired, code, dispatch])

  if (!item) return <Navigate to="/" replace />
  if (expired) return <Navigate to="/" replace />
  return null
}


