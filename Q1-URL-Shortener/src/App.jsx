import './App.css'
import { Container, Box, Typography, AppBar, Toolbar, Button, Grid, IconButton, Tooltip } from '@mui/material'
import Brightness4Icon from '@mui/icons-material/Brightness4'
import Brightness7Icon from '@mui/icons-material/Brightness7'
import { useContext } from 'react'
import { ColorModeContext } from './theme/ColorModeContext.js'
import { Link as RouterLink } from 'react-router-dom'
import UrlShortenerForm from './components/UrlShortenerForm.jsx'
import RightShowcase from './components/RightShowcase.jsx'

function App() {
  const { mode, toggleColorMode } = useContext(ColorModeContext)
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static" className="hero" elevation={0}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            URL Shortener
          </Typography>
          <Tooltip title="Toggle light/dark">
            <IconButton color="inherit" onClick={toggleColorMode} sx={{ mr: 1 }}>
              {mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
          </Tooltip>
          <Button color="inherit" component={RouterLink} to="/stats">Statistics</Button>
        </Toolbar>
      </AppBar>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={7}>
            <Typography variant="h3" gutterBottom fontWeight={700}>
              Create Short Links
            </Typography>
            <UrlShortenerForm />
          </Grid>
          <Grid item xs={12} md={5}>
            <RightShowcase />
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

export default App
