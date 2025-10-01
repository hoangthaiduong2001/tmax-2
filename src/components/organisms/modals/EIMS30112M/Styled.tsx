import { CardContent, CardHeader, styled } from '@mui/material';

export const StyledCardHeader = styled(CardHeader)(({ theme }) => ({
  padding: '12px',

  '& .MuiCardHeader-content > span': {
    fontSize: '13px',
    fontWeight: theme.typography.fontWeightBold,
    lineHeight: '20px',
    letterSpacing: '-0.002em',
  },
}));
export const StyledCardContent = styled(CardContent)(({ theme }) => ({
  padding: '0 12px',
  paddingBottom: '12px !important',
  gap: '12px',
  display: 'flex',
  flexDirection: 'column',
}));
