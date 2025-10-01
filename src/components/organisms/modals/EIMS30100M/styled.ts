import { styled } from '@mui/material';

const StyledModalFormWrapper = styled('form')(({ theme }) => ({
  width: '100%',
  display: 'flex',
  flexDirection: 'row',
  padding: theme.spacing(5),
  backgroundColor: theme.palette.neutralLight['50'],
  border: `1px solid ${theme.palette.border['01']}`,
}));

export { StyledModalFormWrapper };
