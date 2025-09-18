import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { store } from './store/store.js'
import { useMemo, useState, useEffect } from 'react'
import { ColorModeContext } from './theme/ColorModeContext.js'
import RedirectRoute from './routes/RedirectRoute.jsx'
import StatsPage from './routes/StatsPage.jsx'

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/stats', element: <StatsPage /> },
  { path: '/:code', element: <RedirectRoute /> },
])

function RootProviders() {
  const [mode, setMode] = useState(() => localStorage.getItem('color-mode') || 'light')
  useEffect(() => localStorage.setItem('color-mode', mode), [mode])
  const colorMode = useMemo(() => ({
    mode,
    toggleColorMode: () => setMode((m) => (m === 'light' ? 'dark' : 'light')),
  }), [mode])
  const theme = useMemo(() => createTheme({
    palette: {
      mode,
      primary: { main: '#00695f' },
      secondary: { main: '#7b1fa2' },
      ...(mode === 'light' ? { background: { default: '#f7faf9' } } : {}),
    },
    shape: { borderRadius: 12 },
  }), [mode])

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RouterProvider router={router} />
      </ThemeProvider>
    </ColorModeContext.Provider>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RootProviders />
    </Provider>
  </StrictMode>,
)
