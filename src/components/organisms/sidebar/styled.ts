import { NavLink } from 'react-router-dom';

import { Avatar, ListItemButton, ListItemIcon, Stack, styled } from '@mui/material';

import { componentSize, styles } from '@/constants/theme';

const sidebarPaddingLeft = 20;
const menuItemBorderLeftWidth = 3;
const logoHeight = 32;

const SidebarWrapper = styled(Stack)(({ theme }) => ({
  height: '100%',
  width: componentSize.sideBar,
  backgroundColor: theme.palette.background.default,
  ...theme.customShadow['006'],
  zIndex: 999,
  flexDirection: 'column',
  justifyContent: 'space-between',
  flexShrink: 0,
}));

const LogoWrapper = styled(Stack)(({ theme }) => ({
  height: componentSize.header,
  borderBottom: `1px solid ${theme.palette.neutralLight[150]}`,
  display: 'flex',
  paddingLeft: `${sidebarPaddingLeft}px`,
  alignItems: 'center',
  flexShrink: 0,
  '& a': {
    height: `${logoHeight}px`,
  },
}));

const ListItemButtonParentStyled = styled(ListItemButton)(({ theme }) => ({
  marginLeft: 3,
  fontWeight: theme.typography.fontWeightMedium,
  height: '52px',
  padding: `14px 16px 14px ${sidebarPaddingLeft - menuItemBorderLeftWidth}px`,
  '&:hover': {
    backgroundColor: theme.palette.neutralLight[50],
  },
  '.MuiTypography-root': {
    fontWeight: theme.typography.fontWeightMedium,
    fontSize: `${theme.typography?.sidebarParent?.fontSize} !important`,
  },
  '&.Mui-selected': {
    backgroundColor: 'white',
    '&:hover': {
      backgroundColor: theme.palette.neutralLight[50],
    },
  },
}));

const StyledNavLink = styled(NavLink, { shouldForwardProp: (propName) => propName !== 'isChild' })<{
  isChild?: boolean;
}>(({ theme, isChild = false }) => ({
  height: '52px',
  display: 'flex',
  marginLeft: isChild ? 3 : 0,
  '&.active': {
    color: theme.palette.primary.main,
    borderLeft: `3px solid ${theme.palette.primary.main}`,
    marginLeft: 0,
    '.MuiListItemButton-root': {
      backgroundColor: `${theme.palette.purple[50]} !important`,
      marginLeft: 0,
    },
    '.MuiTypography-root': {
      fontWeight: theme.typography.fontWeightBold,
    },
  },
  '&:hover': {
    '.MuiListItemButton-root': {
      backgroundColor: theme.palette.neutralLight[50],
    },
  },
  '.MuiListItemButton-root': {
    height: '100%',
  },
  '.MuiTypography-root': {
    fontSize: theme.typography.base.fontSize,
    fontWeight: theme.typography.fontWeightMedium,
  },
}));

const StyledListItemIcon = styled(ListItemIcon)(() => ({
  ...styles.flexCenter,
  marginRight: '8px',
}));

const LogoutWrapper = styled(Stack)(({ theme }) => ({
  padding: '14px 12px 14px 20px',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderTop: `1px solid ${theme.palette.neutralLight[150]}`,
  flexShrink: 0,
}));

const UserAvatar = styled(Avatar)(({ theme }) => ({
  height: '24px',
  width: '24px',
  backgroundColor: theme.palette.primary[100],
  color: theme.palette.primary[500],
  border: `1px solid ${theme.palette.primary[200]}`,
  paddingTop: '2px',
}));

export {
  ListItemButtonParentStyled,
  LogoWrapper,
  LogoutWrapper,
  SidebarWrapper,
  StyledListItemIcon,
  StyledNavLink,
  UserAvatar,
};
