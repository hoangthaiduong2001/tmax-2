import { Chip, styled, Tab, Typography } from '@mui/material';

const InterfaceIdCode = styled('div')(({ theme }) => ({
  width: 40,
  height: 40,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  border: `1px solid ${theme.palette.border['01']}`,
  borderRadius: theme.spacing(2),
  background: theme.palette.neutralLight['50'],
}));

const InterfaceIdDivider = styled('div')(() => ({
  width: 40,
  height: 40,
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

const StyledTypography = styled(Typography)(({ theme }) => ({
  ...theme.typography.h6,
  lineHeight: '16px',
}));

const StyledTab = styled(Tab)(({ theme }) => ({
  ...theme.typography.tabTitle,
  backgroundColor: '#FBFBFB',
  '&, &.Mui-selected': { fontWeight: 700 },
}));

const StyledChip = styled(Chip, {
  shouldForwardProp: (props) => props !== 'isActive',
})<{ isActive?: boolean }>(({ isActive = false, theme }) => ({
  marginLeft: 2,
  color: isActive ? theme.palette.primary.main : theme.palette.neutralLight[300],
  backgroundColor: isActive ? theme.palette.primary[50] : theme.palette.neutralLight[50],
}));

export { InterfaceIdCode, InterfaceIdDivider, StyledChip, StyledTab, StyledTypography };
