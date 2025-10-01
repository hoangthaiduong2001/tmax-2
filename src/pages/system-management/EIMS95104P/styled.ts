import { OutlinedInput, styled, Typography } from '@mui/material';

export const InterfaceIdCode = styled('div')(({ theme }) => ({
  maxWidth: 80,
  minWidth: 40,
  maxHeight: 80,
  minHeight: 40,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  border: `1px solid ${theme.palette.border['01']}`,
  borderRadius: theme.spacing(2),
  background: theme.palette.neutralLight['50'],
}));

export const StyledTypography = styled(Typography)(({ theme }) => ({
  ...theme.typography.h6,
  lineHeight: '16px',
}));

export const StyledOutlinedInput = styled(OutlinedInput)<{ error?: boolean }>(({ error, theme }) => ({
  borderRadius: '4px !important',
  backgroundColor: theme.palette.neutralLight[0],
  width: '100%',
  borderTopLeftRadius: 0,
  borderBottomLeftRadius: 0,

  '& .MuiOutlinedInput-notchedOutline': {
    borderWidth: '1px',
    borderColor: error ? theme.palette.red[50] : theme.palette.neutralLight[200],
  },

  '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
    borderColor: theme.palette.neutralLight[100],
  },
}));
