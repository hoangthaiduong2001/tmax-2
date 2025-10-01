import { Navigate, Outlet } from 'react-router-dom';

import { paths } from '@/routes/paths';

import { getUserInfo } from '@/config/storage';

const PublicLayout = () => {
  const user = getUserInfo();

  if (user) {
    return <Navigate to={paths.index} />;
  }

  return (
    <>
      <Outlet />
    </>
  );
};

export default PublicLayout;
