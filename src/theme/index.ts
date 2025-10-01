import { createTheme } from '@mui/material/styles';

import { NotoSansCJKKR } from '@/theme/font';

import componentsTheme from './components';
import layoutTheme from './layout';
import paletteTheme from './palette';

const theme = createTheme({
  palette: paletteTheme,
  components: {
    ...componentsTheme,
    MuiCssBaseline: {
      styleOverrides: NotoSansCJKKR,
    },
  },
  ...layoutTheme,
});

export default theme;
