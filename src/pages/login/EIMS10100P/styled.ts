import { Button, FormControlLabel, Paper, styled, Typography } from '@mui/material';

const StyledLoginWrapper = styled('div')(({ theme }) => ({
  width: '100vw',
  height: '100vh',
  display: 'flex',
  justifyContent: 'center',
  backgroundColor: theme.palette.background['03'],
}));

const StyledLogin = styled('div')(() => ({
  width: '440px',
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  position: 'relative',
}));

const StyledTitle = styled(Typography)(() => ({
  margin: '20px 0 34px',
}));

const StyledFormPaperWrapper = styled(Paper)(() => ({
  width: '100%',
  padding: '60px',
}));

const StyledForm = styled('form')(() => ({
  input: {
    height: '42px',
  },
  '.MuiFormHelperText-root': {
    fontSize: '13px',
  },
}));

const StyledCheckbox = styled(FormControlLabel)(() => ({
  margin: '20px 0 30px',

  '> span': {
    marginRight: '8px',
  },
}));

const StyledSubmitButton = styled(Button)(() => ({
  width: '100%',
  height: '58px',
  fontSize: '16px !important',
}));

const StyledCaption = styled(Typography)(() => ({
  marginTop: '20px',
  textAlign: 'center',
}));

const StyledCopyright = styled(Typography)(() => ({
  position: 'absolute',
  bottom: '32px',
}));

export {
  StyledCaption,
  StyledCheckbox,
  StyledCopyright,
  StyledForm,
  StyledFormPaperWrapper,
  StyledLogin,
  StyledLoginWrapper,
  StyledSubmitButton,
  StyledTitle,
};
