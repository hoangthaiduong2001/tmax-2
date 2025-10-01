import { NavLink } from 'react-router-dom';

import { Breadcrumbs, styled } from '@mui/material';

const BreadcrumbWrapper = styled(Breadcrumbs)(({ theme }) => ({
  '.MuiBreadcrumbs-li': {
    ':last-child': {
      color: theme.palette.blue[600],
    },
  },
  '.MuiBreadcrumbs-separator': {
    color: theme.palette.neutralLight[400],
    margin: '0 4px',
  },
  fontSize: theme.typography.helper.fontSize,
  lineHeight: '14px',
  padding: '0 4px',
}));

const StyledNavLink = styled(NavLink)(({ theme }) => ({
  color: theme.palette.neutralLight[800],
  '&:hover': {
    color: theme.palette.blue[600],
    backgroundColor: theme.palette.neutralLight[50],
  },
  '&:focus': {
    backgroundColor: theme.palette.neutralLight[150],
  },
}));

export { BreadcrumbWrapper, StyledNavLink };
