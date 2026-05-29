import { Routes, Route } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import theme from './theme'
import Layout from './layouts/Layout'
import Landing from './pages/Landing/Landing'
import BookDetail from './pages/BookDetail/BookDetail'
import NotFound from './pages/NotFound/NotFound'

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Layout>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/book/:workId" element={<BookDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </ThemeProvider>
  )
}
