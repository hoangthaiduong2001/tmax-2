import { styled } from '@mui/material';

export const StyledFormSearchCommonWrapper = styled('form')(({ theme }) => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'row',
  padding: '15px 8px 15px 16px',
  backgroundColor: theme.palette.neutralLight['50'],
  border: `1px solid ${theme.palette.border['01']}`,
  marginTop: '3px',
}));
