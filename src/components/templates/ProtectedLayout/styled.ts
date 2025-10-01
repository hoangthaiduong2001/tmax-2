import { alpha, Box, Grid, styled } from '@mui/material';

const GridContainer = styled(Grid)(({ theme }) => ({
  display: 'flex',
  height: '100vh',
  width: '100vw',
  overflow: 'hidden',

  '*::-webkit-scrollbar': {
    width: '6px',
    height: '6px',
  },
  '*::-webkit-scrollbar-thumb': {
    borderRadius: '5px',
    background: alpha(theme.palette.neutralLight[500], 0.4),
    '&:hover': {
      background: alpha(theme.palette.neutralLight[500], 0.8),
    },
    '&:active': {
      background: alpha(theme.palette.neutralLight[500], 0.6),
    },
  },
  '*::-webkit-scrollbar-track': {
    background: theme.palette.neutralLight[50],
    '&:horizontal': {
      borderTop: `1px solid ${theme.palette.border['05']}`,
    },
    '&:vertical': {
      borderLeft: `1px solid ${theme.palette.border['05']}`,
    },
  },
}));

const PageContainer = styled(Grid)(({ theme }) => ({
  backgroundColor: theme.palette.neutralLight[50],
  flex: 1,
  overflow: 'auto',
}));

const MainContainer = styled(Box)({
  position: 'relative',
  width: '100%',
});

export { GridContainer, MainContainer, PageContainer };
