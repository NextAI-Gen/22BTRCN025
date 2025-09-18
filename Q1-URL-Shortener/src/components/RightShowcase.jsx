import { useSelector } from 'react-redux'
import { Box, Paper, Typography, Stack, Link, Divider } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

export default function RightShowcase() {
  const urls = useSelector((s) => s.urls.items)
  const clicks = useSelector((s) => s.clicks.events)

  const recent = [...urls]
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 5)

  const totalClicks = urls.reduce((sum, u) => sum + (u.clicks || 0), 0)

  return (
    <Stack spacing={2} sx={{ position: 'sticky', top: 24 }}>
      <Paper elevation={0} sx={{ p: 3, borderRadius: 3, background: 'linear-gradient(135deg, rgba(0,105,95,0.1), rgba(123,31,162,0.08))', border: '1px solid rgba(0,0,0,0.06)' }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Your Session Summary
        </Typography>
        <Stack direction="row" spacing={2}>
          <Stat label="Short Links" value={urls.length} />
          <Stat label="Total Clicks" value={totalClicks} />
          <Stat label="Logs" value={(JSON.parse(localStorage.getItem('appLogs') || '[]')).length} />
        </Stack>
      </Paper>

      <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: '1px solid rgba(0,0,0,0.06)' }}>
        <Typography variant="subtitle1" fontWeight={700} gutterBottom>
          Recent Short Links
        </Typography>
        <Stack spacing={1}>
          {recent.length === 0 && (
            <Typography variant="body2" color="text.secondary">Shorten a URL to see it here.</Typography>
          )}
          {recent.map((r) => (
            <Box key={r.code} className="results-item">
              <Typography variant="body2">
                <Link component={RouterLink} to={`/${r.code}`}>{window.location.origin}/{r.code}</Link>
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {new Date(r.createdAt).toLocaleString()} · clicks {r.clicks}
              </Typography>
            </Box>
          ))}
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Typography variant="body2">
          Explore full details in <Link component={RouterLink} to="/stats">Statistics</Link>
        </Typography>
      </Paper>

      {null}
    </Stack>
  )
}

function Stat({ label, value }) {
  return (
    <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.6)', border: '1px solid rgba(0,0,0,0.06)', minWidth: 110 }}>
      <Typography variant="h5" fontWeight={700}>{value}</Typography>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
    </Box>
  )
}


