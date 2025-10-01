import { HashRouter, Route, Routes } from 'react-router-dom';

import ProtectedLayout from '@/components/templates/ProtectedLayout';
import PublicLayout from '@/components/templates/PublicLayout';

import Login from '@/pages/login/EIMS10100P';
import PageNotFound from '@/pages/pageNotFound';
import ProtectedRoutes from '@/routes/guards/ProtectedRoutes';
import { paths } from '@/routes/paths';

const AppRoutes = () => {
  return (
    <HashRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route
            path={paths.login}
            element={<Login />}
          />
        </Route>
        <Route
          path={paths.pageNotFound}
          element={<PageNotFound />}
        />
        <Route
          path="/"
          element={<ProtectedLayout />}
        >
          <Route
            path="*"
            element={<ProtectedRoutes />}
          />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default AppRoutes;
