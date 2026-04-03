import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App.tsx'
import { BrowserRouter } from 'react-router'
import { ThemeProvider } from '@emotion/react'
import { CssBaseline, GlobalStyles } from '@mui/material'
import { fontFace, theme } from './theme/theme.ts'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <GlobalStyles styles={fontFace} />
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </QueryClientProvider>

  </StrictMode>,
)
