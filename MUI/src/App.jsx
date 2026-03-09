
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button from './components/Button'
import ColorButtons from './components/Button'
import InputFileUpload from './components/Uplooad'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Righbar from './components/Righbar'
import Feed from './components/Feed'
import Stack from '@mui/material/Stack'
import Box from '@mui/material/Box'
import { useState } from 'react'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

function App() {
  const [mode, setMode] = useState('light')

  const theme = createTheme({
    palette: {
      mode: mode,
    },
  })

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box bgcolor={"background.default"} color={"text.primary"}>
        <Navbar />
        <Stack direction={'row'} justifyContent={'space-between'}>
          <Sidebar mode={mode} setMode={setMode} />
          <Feed />
          <Righbar />
        </Stack>
      </Box>
    </ThemeProvider>
  )
}

export default App
