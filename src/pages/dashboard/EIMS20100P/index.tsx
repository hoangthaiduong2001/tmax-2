import { UserRoleEnum } from '@/apis/generated/data-contracts';
import AdminDashboard from '@/pages/dashboard/EIMS20100P/adminDashboard';
import ApproverDashboard from '@/pages/dashboard/EIMS20100P/approverDashboard';
import UserDashboard from '@/pages/dashboard/EIMS20100P/userDashboard';
import { useAuth } from '@/utils/hooks/useAuth';

const Dashboard = () => {
  const { user } = useAuth();
  const role = user?.role;

  return (
    <>
      {role === UserRoleEnum.ROLE_ADMIN && <AdminDashboard />}
      {role === UserRoleEnum.ROLE_NORMAL && <UserDashboard />}
      {role === UserRoleEnum.ROLE_APPROVAL_MANAGER && <ApproverDashboard />}
    </>
  );
};

export default Dashboard;
