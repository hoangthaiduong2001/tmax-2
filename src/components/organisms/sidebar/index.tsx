import { Fragment, useEffect, useState } from 'react';
import { NavigateFunction, useLocation, useNavigate } from 'react-router-dom';

import { ExpandLess, ExpandMore } from '@mui/icons-material';
import { Box, Collapse, List, ListItemButton, ListItemText } from '@mui/material';

import Logo from '@/components/molecules/logo';
import UserLogout from '@/components/molecules/userLogout';
import {
  ListItemButtonParentStyled,
  SidebarWrapper,
  StyledListItemIcon,
  StyledNavLink,
} from '@/components/organisms/sidebar/styled';
import { TMenu } from '@/components/organisms/sidebar/types';
import { getMenuWithRole } from '@/components/organisms/sidebar/utils';

import { UserRoleEnum } from '@/apis/generated/data-contracts';

import { getUserInfo } from '@/config/storage';

const renderTreeChild = (child: TMenu, pathName: string, navigate: NavigateFunction) => {
  return (
    <List
      disablePadding
      key={child.id}
    >
      <StyledNavLink
        to={child.path || ''}
        onClick={() => {
          if (child.path === pathName) navigate(0);
        }}
        isChild
      >
        <ListItemButton sx={{ paddingLeft: '48px' }}>
          <ListItemText
            primary={child.label}
            sx={(theme) => ({ ...theme.typography.base })}
          />
        </ListItemButton>
      </StyledNavLink>
    </List>
  );
};

const Sidebar = () => {
  const user = getUserInfo();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menu, setMenu] = useState<TMenu[]>([]);
  const [expandedMenuId, setExpandedMenuId] = useState<string>();

  const onSelectParentMenu = (menu: TMenu) => {
    const menuId = menu.id || '';

    setExpandedMenuId(menuId === expandedMenuId ? 'none' : menuId);
  };

  const setExpandedMenu = (menuList: TMenu[]) => {
    const parentMenuSelected = menuList.find((parentMenu) =>
      parentMenu.child?.find((childMenu) => childMenu.path && pathname.includes(childMenu.path))
    );

    setExpandedMenuId(parentMenuSelected?.id || '');
  };

  useEffect(() => {
    if (menu.length) {
      setExpandedMenu(menu);
    }
  }, [pathname]);

  useEffect(() => {
    const menu: TMenu[] = getMenuWithRole(user?.role);
    if (user?.role === UserRoleEnum.ROLE_ADMIN) {
      if (import.meta.env.PROD) {
        const demoIdx = menu.findIndex((item) => item.id === 'demo');
        menu.splice(demoIdx, 1);
      }
    }
    setMenu(menu);
    setExpandedMenu(menu);
  }, [user.role]);

  return (
    <SidebarWrapper>
      <Logo />
      <List sx={{ paddingTop: 0, flexGrow: 1, overflowY: 'auto' }}>
        {menu.map((item) => (
          <Fragment key={item.id}>
            {item.child ? (
              <Box>
                <ListItemButtonParentStyled
                  onClick={() => onSelectParentMenu(item)}
                  selected={expandedMenuId === item.id}
                >
                  <StyledListItemIcon>{item.icon}</StyledListItemIcon>
                  <ListItemText
                    primary={item.label}
                    sx={(theme) => ({ ...theme.typography.sidebarParent, marginBottom: 0, marginTop: 1 })}
                  />
                  {expandedMenuId === item.id ? (
                    <ExpandLess
                      sx={(theme) => ({
                        fontSize: theme.iconSize.base,
                        fontWeight: theme.typography.fontWeightRegular,
                      })}
                    />
                  ) : (
                    <ExpandMore
                      sx={(theme) => ({
                        fontSize: theme.iconSize.base,
                        fontWeight: theme.typography.fontWeightRegular,
                      })}
                    />
                  )}
                </ListItemButtonParentStyled>
                {item.child && (
                  <Collapse
                    sx={{ paddingX: '0' }}
                    in={expandedMenuId === item.id}
                    timeout="auto"
                    unmountOnExit
                  >
                    {item.child.map((child) => renderTreeChild(child, pathname, navigate))}
                  </Collapse>
                )}
              </Box>
            ) : (
              <Box>
                <StyledNavLink
                  to={item.path || ''}
                  onClick={() => {
                    if (item.path === pathname) navigate(0);
                  }}
                >
                  <ListItemButtonParentStyled>
                    <StyledListItemIcon>{item.icon}</StyledListItemIcon>
                    <ListItemText
                      primary={item.label}
                      sx={(theme) => ({ ...theme.typography.sidebarParent, marginBottom: 0, marginTop: 1 })}
                    />
                  </ListItemButtonParentStyled>
                </StyledNavLink>
              </Box>
            )}
          </Fragment>
        ))}
      </List>
      <UserLogout />
    </SidebarWrapper>
  );
};

export default Sidebar;
