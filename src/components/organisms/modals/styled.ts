import { DialogActions, DialogContent, DialogTitle, styled } from '@mui/material';

const DialogTitleStyled = styled(DialogTitle)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  ...theme.typography.buttonLarge,
}));

const DialogContentStyled = styled(DialogContent)(() => ({
  overflowY: 'auto',
  height: '100%',
}));

const DialogActionsStyled = styled(DialogActions)(() => ({
  display: 'flex',
  justifyContent: 'flex-end',
}));

export { DialogActionsStyled, DialogContentStyled, DialogTitleStyled };
