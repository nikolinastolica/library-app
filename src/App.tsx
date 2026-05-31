import { Routes, Route } from "react-router-dom";
import { StyledEngineProvider, ThemeProvider } from "@mui/material/styles";
import Layout from "./layouts/Layout";
import Landing from "./pages/Landing/Landing";
import BookDetail from "./pages/BookDetail/BookDetail";
import NotFound from "./pages/NotFound/NotFound";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import theme from "./theme";

export default function App() {
  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <ErrorBoundary>
          <Layout>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/book/:workId" element={<BookDetail />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </ErrorBoundary>
      </ThemeProvider>
    </StyledEngineProvider>
  );
}
