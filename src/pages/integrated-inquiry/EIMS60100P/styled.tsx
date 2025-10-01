import { Paper, styled, Typography } from '@mui/material';

export const SummaryWrapper = styled(Paper)({
  padding: '20px 40px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const BoldTypography = styled(Typography)({
  fontWeight: 'bold',
  fontSize: '15px',
});

export const NumberStyled = styled(BoldTypography)({
  textDecoration: 'underline',
  padding: '0 5px',
});

export const ErrorUnderline = styled(Typography)(({ theme }) => ({
  textDecoration: 'underline',
  color: theme.palette.red[500],
}));
