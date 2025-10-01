import { styled } from '@mui/material';

const StyledApprovalView = styled('div')({
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
});

const StyledSpan = styled('span')<{ color?: string; marginBottom?: number }>(({ theme, color, marginBottom = 0 }) => ({
  marginBottom: marginBottom + 'px',
  ...theme.typography.base,
  color: color || theme.palette.neutralLight[800],
  wordBreak: 'break-all',
}));

export { StyledApprovalView, StyledSpan };
