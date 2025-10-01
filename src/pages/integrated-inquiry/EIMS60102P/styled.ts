import { Box, styled } from '@mui/material';

const InterfaceIdCode = styled(Box)(({ theme }) => ({
  width: 40,
  height: 40,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  border: `1px solid ${theme.palette.border['01']}`,
  borderRadius: theme.spacing(2),
  background: theme.palette.neutralLight['50'],
}));

const InterfaceIdDivider = styled(Box)(() => ({
  width: 40,
  height: 40,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

export { InterfaceIdCode, InterfaceIdDivider };
