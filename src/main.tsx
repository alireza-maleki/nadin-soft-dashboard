import { Suspense, useMemo, useEffect } from "react";
import ReactDOM from "react-dom/client";
import { useUIStore } from "./stores/useUIStore";
import { getTheme } from "./theme";
import createEmotionCache from "./utils/createEmotionCache";
import { CacheProvider } from "@emotion/react";
import {
  ThemeProvider,
  CssBaseline,
  Box,
  CircularProgress,
  Container,
} from "@mui/material";
import App from "./App";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const Loading = () => {
  return (
    <Container
      sx={{
        width: "100%",
        height: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box>
        <CircularProgress size={60} />
      </Box>
    </Container>
  );
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: 1000 * 60 * 5, // 5 min
      staleTime: 1000 * 60, // 1 min
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: 1,
    },
  },
});

function Root() {
  const lang = useUIStore((s) => s.lang);
  const isDark = useUIStore((s) => s.isDark);

  const rtl = lang === "fa";

  // Emotion cache for RTL/LTR
  const cache = useMemo(() => createEmotionCache(rtl), [rtl]);

  // MUI Theme
  const theme = useMemo(() => getTheme(isDark, rtl), [isDark, rtl]);

  useEffect(() => {
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.documentElement.lang = lang;
  }, [rtl, lang]);

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Suspense fallback={<Loading />}>
          <QueryClientProvider client={queryClient}>
            <App />
          </QueryClientProvider>
        </Suspense>
      </ThemeProvider>
    </CacheProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<Root />);
