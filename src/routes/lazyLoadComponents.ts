import withLazyLoad from '@/routes/withLazyLoad';

// Approval's page
export const MyJobStatusSearchPage = withLazyLoad(() => import('@/pages/integrated-inquiry/EIMS60100P'));
export const InterfaceDetailPage = withLazyLoad(() => import('@/pages/integrated-inquiry/EIMS60102P'));
export const MessageDetailPage = withLazyLoad(() => import('@/pages/integrated-inquiry/EIMS60101P'));
export const CommonMessageSearchPage = withLazyLoad(() => import('@/pages/common-message/EIMS70100P'));
export const CommonMessageCreatePage = withLazyLoad(() => import('@/pages/common-message/EIMS70101P'));
export const CommonMessageDetailPage = withLazyLoad(() => import('@/pages/common-message/EIMS70102P'));
export const MetaStandardDataSearchPage = withLazyLoad(() => import('@/pages/meta/EIMS80100P'));
export const MetaStandardDataDetailPage = withLazyLoad(() => import('@/pages/meta/EIMS80101P'));

// User's page
export const MessageCreatePage = withLazyLoad(() => import('@/pages/message/EIMS40100P'));
export const InterfaceCreatePage = withLazyLoad(() => import('@/pages/interface/EIMS50100P'));
export const InterfaceCreatePageNew = withLazyLoad(() => import('@/pages/interface/EIMS50100P-New'));
export const TemplateManagementPage = withLazyLoad(() => import('@/pages/system-management/EIMS95105P'));
export const TemplateDetailPage = withLazyLoad(() => import('@/pages/system-management/EIMS95115P'));
export const UserDetailPage = withLazyLoad(() => import('@/pages/user-manage/EIMS90103P'));
export const UserEditPage = withLazyLoad(() => import('@/pages/user-manage/EIMS90103P/components/EditUser'));

// Admin's page
export const CommonHeaderMsgManagementPage = withLazyLoad(() => import('@/pages/foundation-data-manage/EIMS85100P'));
export const CommonHeaderMsgCreatePage = withLazyLoad(() => import('@/pages/foundation-data-manage/EIMS85103P'));
export const CommonHeaderMsgEditPage = withLazyLoad(
  () => import('@/pages/foundation-data-manage/EIMS85106P/components/CommonHeaderMessageEditPage')
);
export const CommonHeaderMsgDetailPage = withLazyLoad(() => import('@/pages/foundation-data-manage/EIMS85106P'));
export const SystemCodeManagementPage = withLazyLoad(() => import('@/pages/foundation-data-manage/EIMS85102P'));
export const CommonCodeManagementPage = withLazyLoad(() => import('@/pages/foundation-data-manage/EIMS95101P'));
export const CommonCodeCreatePage = withLazyLoad(() => import('@/pages/foundation-data-manage/EIMS95107P'));
export const CommonCodeDetailPage = withLazyLoad(() => import('@/pages/foundation-data-manage/EIMS95112P'));
export const CommonCodeEditPage = withLazyLoad(
  () => import('@/pages/foundation-data-manage/EIMS95107P/components/EditCommonCode')
);
export const UserManagementPage = withLazyLoad(() => import('@/pages/user-manage/EIMS90100P'));
export const UserCreatePage = withLazyLoad(() => import('@/pages/user-manage/EIMS90102P'));
export const UserLoginHistoryPage = withLazyLoad(() => import('@/pages/user-manage/EIMS90101P'));
export const MessageTypeExInfoManagementPage = withLazyLoad(() => import('@/pages/foundation-data-manage/EIMS85101P'));
export const MessageTypeExInfoCreatePage = withLazyLoad(() => import('@/pages/foundation-data-manage/EIMS85104P'));
export const MessageTypeExInfoDetailPage = withLazyLoad(() => import('@/pages/foundation-data-manage/EIMS85107P'));
export const MessageTypeExInfoEditPage = withLazyLoad(
  () => import('@/pages/foundation-data-manage/EIMS85107P/components/EditExInfoMessage')
);
export const ExInfoManagementPage = withLazyLoad(() => import('@/pages/system-management/EIMS95102P'));
export const ExInfoCreatePage = withLazyLoad(() => import('@/pages/system-management/EIMS95108P'));
export const ExInfoDetailPage = withLazyLoad(() => import('@/pages/system-management/EIMS95113P'));
export const ExInfoEditPage = withLazyLoad(
  () => import('@/pages/system-management/EIMS95113P/components/ExInfoEditPage')
);
export const BusinessSystemSettingPage = withLazyLoad(() => import('@/pages/system-management/EIMS95103P'));
export const InterfaceIdCreatePage = withLazyLoad(() => import('@/pages/system-management/EIMS95104P'));
export const DeploySystemManagementPage = withLazyLoad(() => import('@/pages/system-management/EIMS95106P'));
export const DetailDeploySystemPage = withLazyLoad(() => import('@/pages/system-management/EIMS95116P'));
export const CreateDeploySystemPage = withLazyLoad(() => import('@/pages/system-management/EIMS95111P'));
export const EditDeploySystemPage = withLazyLoad(
  () => import('@/pages/system-management/EIMS95111P/components/DeployServerEdit')
);
export const Dashboard = withLazyLoad(() => import('@/pages/dashboard/EIMS20100P'));
