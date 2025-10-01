import 'reactflow/dist/base.css';

import { CssBaseline, ThemeProvider } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import 'dayjs/locale/ko';
import { SnackbarProvider } from 'notistack';
import 'reflect-metadata';

import AppRoutes from '@/routes/AppRoutes';

// import { AppContextProvider } from '@/utils/context/AppContext';
// import ErrorFallback from '@/pages/error/ErrorFallback';
import theme from '@/theme';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 0, // Default retry 0
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      {/* <ReactQueryDevtools initialIsOpen={false} /> */}
      <ThemeProvider theme={theme}>
        <CssBaseline>
          <LocalizationProvider
            dateAdapter={AdapterDayjs}
            adapterLocale="ko"
          >
            <SnackbarProvider maxSnack={10}>
              <AppRoutes />
            </SnackbarProvider>
          </LocalizationProvider>
        </CssBaseline>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
