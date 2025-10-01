import { styled, Typography } from '@mui/material';

import CommonTextField from '@/components/atoms/input/CommonTextField';

const StyledGhostText = styled(CommonTextField)(({ theme }) => ({
  color: theme.palette.neutralLight['400'],
}));

const StyledTitle = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(6),
}));

export { StyledGhostText, StyledTitle };
