import { InputBase, styled, Typography } from '@mui/material';

const StyledFormWrapper = styled('form')(({ theme }) => ({
  marginTop: theme.spacing(5),
}));

const StyledGhostText = styled(InputBase)(({ theme }) => ({
  color: theme.palette.neutralLight['400'],
}));

const StyledTitle = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(6),
}));

export { StyledFormWrapper, StyledGhostText, StyledTitle };
