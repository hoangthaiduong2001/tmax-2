import { Paper, styled, Typography } from '@mui/material';

import CommonTextField from '@/components/atoms/input/CommonTextField';

const StyledComponentWrapper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(5),
  marginTop: theme.spacing(6),
  marginBottom: theme.spacing(6),
}));

const StyledFormWrapper = styled('form')(({ theme }) => ({
  marginTop: theme.spacing(5),
}));

const StyledCommonMessageTitleWrapper = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
  height: '40px',
  alignItems: 'flex-start',
  marginBottom: '8px',
});

const StyledGhostText = styled(CommonTextField)(({ theme }) => ({
  color: theme.palette.neutralLight['400'],
}));

const StyledTitle = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(6),
}));

export { StyledCommonMessageTitleWrapper, StyledComponentWrapper, StyledFormWrapper, StyledGhostText, StyledTitle };
