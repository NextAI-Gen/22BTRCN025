import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { z } from 'zod'
import { createShortUrls } from '../slices/urlsSlice.js'
import { Paper, Box, TextField, Grid, Button, Typography, Alert, Link, IconButton, Tooltip, Divider } from '@mui/material'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import { Link as RouterLink } from 'react-router-dom'

const urlSchema = z.object({
  longUrl: z.string().url('Enter a valid URL'),
  validity: z
    .union([z.string(), z.number()])
    .optional()
    .transform((v) => (v === undefined || v === '' ? undefined : Number(v)))
    .refine((v) => v === undefined || Number.isInteger(v), 'Validity must be an integer'),
  shortcode: z
    .string()
    .optional()
    .transform((v) => (v ? v.trim() : undefined))
    .refine((v) => v === undefined || /^[a-zA-Z0-9]{4,16}$/.test(v), 'Alphanumeric 4-16 chars'),
})

export default function UrlShortenerForm() {
  const dispatch = useDispatch()
  const urls = useSelector((s) => s.urls.items)
  const [rows, setRows] = useState(Array.from({ length: 5 }, () => ({ longUrl: '', validity: '', shortcode: '' })))
  const [error, setError] = useState('')
  const [created, setCreated] = useState([])

  const onChange = (idx, field, value) => {
    setRows((r) => r.map((row, i) => (i === idx ? { ...row, [field]: value } : row)))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const toCreate = []
    for (const row of rows) {
      if (!row.longUrl) continue
      const parsed = urlSchema.safeParse(row)
      if (!parsed.success) {
        setError(parsed.error.issues[0].message)
        return
      }
      toCreate.push({
        longUrl: parsed.data.longUrl,
        validity: parsed.data.validity ?? 30,
        shortcode: parsed.data.shortcode,
      })
    }
    if (toCreate.length === 0) {
      setError('Enter at least one URL')
      return
    }
    const createdPayload = dispatch(createShortUrls(toCreate))
    setCreated(createdPayload)
  }

  return (
    <Paper component="form" onSubmit={handleSubmit} sx={{ p: { xs: 2, md: 3 }, borderRadius: 3, boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
      <Grid container spacing={2}>
        {rows.map((row, idx) => (
          <Grid item xs={12} key={idx}>
            <Box display="flex" gap={1}>
              <TextField label="Long URL" fullWidth size="small" value={row.longUrl} onChange={(e) => onChange(idx, 'longUrl', e.target.value)} />
              <TextField label="Validity (min)" size="small" type="number" value={row.validity} onChange={(e) => onChange(idx, 'validity', e.target.value)} sx={{ width: 160 }} />
              <TextField label="Preferred shortcode" size="small" value={row.shortcode} onChange={(e) => onChange(idx, 'shortcode', e.target.value)} sx={{ width: 220 }} />
            </Box>
          </Grid>
        ))}
        <Grid item xs={12}>
          <Button type="submit" variant="contained" size="large">Shorten</Button>
        </Grid>
        {error && (
          <Grid item xs={12}>
            <Alert severity="error">{error}</Alert>
          </Grid>
        )}
        {created.length > 0 && (
          <Grid item xs={12}>
            <Divider sx={{ my: 2 }} />
            <Typography variant="h6" gutterBottom>Results</Typography>
            <Grid container spacing={1}>
              {created.map((c) => (
                <Grid item xs={12} key={c.code}>
                  <Box className="results-item" display="flex" alignItems="center" justifyContent="space-between">
                    <Box>
                      <Link component={RouterLink} to={`/${c.code}`}>{window.location.origin}/{c.code}</Link>
                      <Typography variant="body2" color="text.secondary">
                        Expires: {new Date(c.expiresAt).toLocaleString()} — Source: {c.longUrl}
                      </Typography>
                    </Box>
                    <Tooltip title="Copy link">
                      <IconButton onClick={() => navigator.clipboard.writeText(`${window.location.origin}/${c.code}`)}>
                        <ContentCopyIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        )}
      </Grid>
    </Paper>
  )
}


