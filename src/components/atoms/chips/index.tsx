import { Chip, styled } from '@mui/material';

export const StyledChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== 'isActivated',
})<{ isActivated?: boolean }>(({ isActivated = false, theme }) => {
  return {
    background: isActivated ? theme.palette.purple[100] : 'none',
  };
});
