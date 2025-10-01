import { Stack, styled } from '@mui/material';

const AccountWrapper = styled(Stack)(({ theme }) => ({
  cursor: 'pointer',
  padding: '5px',
  borderRadius: '5px',
  '&:hover': {
    backgroundColor: theme.palette.neutralLight[50],
  },
}));

export default AccountWrapper;
