import { Paper, Stack, styled } from '@mui/material';

const FormSection = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(5),
  marginTop: theme.spacing(5),
}));

const ControlWrapper = styled(Stack)({
  padding: '5px 8px',
  flexGrow: 1,
  alignItems: 'center',
  width: '100%',
});

const FormControlLabelWrapper = styled(Stack, {
  shouldForwardProp: (prop) => prop !== 'useWidthDefault',
})<{ useWidthDefault?: boolean }>(({ useWidthDefault = true }) => ({
  minHeight: '40px',
  alignContent: 'stretch',
  height: '100%',
  width: useWidthDefault ? '100%' : undefined,
}));

const StyledFormWrapper = styled('form')(({ theme }) => ({
  marginTop: theme.spacing(5),
}));

export { ControlWrapper, FormControlLabelWrapper, FormSection, StyledFormWrapper };
