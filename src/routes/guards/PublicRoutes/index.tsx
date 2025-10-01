import { Suspense } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

import Loader from '@/components/atoms/loading';

import { useAuth } from '@/utils/hooks/useAuth';

const PublicRoutes = () => {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/" />;
  }

  return (
    <Suspense fallback={<Loader isFullScreen />}>
      <Outlet />
    </Suspense>
  );
};

export default PublicRoutes;
