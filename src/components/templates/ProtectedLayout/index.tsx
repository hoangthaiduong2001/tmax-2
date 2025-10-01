import { useEffect } from 'react';
import { createSearchParams, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';

import Sidebar from '@/components/organisms/sidebar';
import { GridContainer, MainContainer, PageContainer } from '@/components/templates/ProtectedLayout/styled';

import { paths } from '@/routes/paths';

import { getUserInfo } from '@/config/storage';

const ProtectedLayout = () => {
  const navigate = useNavigate();
  const user = getUserInfo();
  const location = useLocation();

  useEffect(() => {
    if (!user) {
      const currentPath = location.pathname;
      navigate({
        pathname: paths.login,
        search: createSearchParams({ redirect: currentPath }).toString(),
      });
    } else {
      if (location.pathname === '/') {
        navigate(paths.dashboard.index, { replace: true });
      }
    }
  }, [location.pathname]);

  if (!user) {
    return <Navigate to={paths.login} />;
  }

  return (
    <GridContainer>
      <Sidebar />
      <PageContainer>
        <MainContainer>
          <Outlet />
        </MainContainer>
      </PageContainer>
    </GridContainer>
  );
};

export default ProtectedLayout;
