import { useSelector } from 'react-redux'
import { Container, Box, Typography, AppBar, Toolbar, Button, Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

export default function StatsPage() {
  const urls = useSelector((s) => s.urls.items)
  const clicks = useSelector((s) => s.clicks.events)

  const clicksByCode = clicks.reduce((acc, c) => {
    acc[c.code] = acc[c.code] || []
    acc[c.code].push(c)
    return acc
  }, {})

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>Statistics</Typography>
          <Button color="inherit" component={RouterLink} to="/">Home</Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h5" gutterBottom>Shortened URLs</Typography>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Expires</TableCell>
              <TableCell>Clicks</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {urls.map((u) => (
              <TableRow key={u.code}>
                <TableCell>{window.location.origin}/{u.code}</TableCell>
                <TableCell>{new Date(u.createdAt).toLocaleString()}</TableCell>
                <TableCell>{new Date(u.expiresAt).toLocaleString()}</TableCell>
                <TableCell>{u.clicks}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h6" gutterBottom>Click Details</Typography>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Code</TableCell>
                <TableCell>Timestamp</TableCell>
                <TableCell>Source</TableCell>
                <TableCell>Location</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {clicks.map((c) => (
                <TableRow key={c.id}>
                  <TableCell>{c.code}</TableCell>
                  <TableCell>{new Date(c.timestamp).toLocaleString()}</TableCell>
                  <TableCell>{c.source}</TableCell>
                  <TableCell>{c.location}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Container>
    </Box>
  )
}


