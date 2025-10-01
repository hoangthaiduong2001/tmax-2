import { Stack, styled } from '@mui/material';

export const PageNotFoundComponent = styled(Stack)(({ theme }) => ({
  width: '100vw',
  height: '100vh',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: theme.palette.background['03'],
  padding: '32px',
  position: 'relative',
  flexDirection: 'column',
}));

export const NotFoundTitle = styled('h1')(({ theme }) => ({
  fontSize: '64px',
  fontWeight: theme.typography.fontWeightBold,
}));
