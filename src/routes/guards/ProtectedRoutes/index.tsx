import { ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import { UserRoleEnum } from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';
import { routes } from '@/routes/routes';

import { getUserInfo } from '@/config/storage';
import { RouteItem } from '@/types/route';

const ProtectedRoutes = () => {
  const user = getUserInfo();
  const role = user?.role;

  const getElementBaseRole = (route: RouteItem): ReactNode => {
    if (role === UserRoleEnum.ROLE_ADMIN) {
      return route.element;
    }
    if (route.roles) {
      if (!route.roles.includes(role)) {
        return (
          <Navigate
            to={paths.pageNotFound}
            replace
          />
        );
      }
    }
    return route.element;
  };

  const generateRoute = (routes: RouteItem[]): ReactNode => {
    return routes.map((route) => (
      <Route
        path={route.path}
        element={getElementBaseRole(route)}
        key={route.path}
      >
        {route.child?.length && (
          <>
            <Route
              index
              element={route.child[0].path ? <Navigate to={route.child[0].path} /> : route.child[0].element}
            />
            {generateRoute(route.child)}
          </>
        )}
      </Route>
    ));
  };

  return (
    <Routes>
      {generateRoute(routes)}
      <Route
        path="*"
        element={
          <Navigate
            to={paths.pageNotFound}
            replace
          />
        }
      />
    </Routes>
  );
};

export default ProtectedRoutes;
