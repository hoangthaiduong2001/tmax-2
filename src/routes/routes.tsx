import { Outlet } from 'react-router-dom';

import { UserRoleEnum } from '@/apis/generated/data-contracts';
import Api from '@/pages/demo/api';
import ConfirmModalDemo from '@/pages/demo/ConfirmModalDemo';
import FormModalDemo from '@/pages/demo/FormModalDemo';
import FormUsage from '@/pages/demo/formUsage';
import IconPage from '@/pages/demo/icon';
import MessageMappingDemo from '@/pages/demo/messageMapping';
import PageLayout from '@/pages/demo/pageLayout';
import { default as TableFormExample } from '@/pages/demo/tableForm';
import CommonComponentExamples from '@/pages/demo/tableView';
import {
  BusinessSystemSettingPage,
  CommonCodeCreatePage,
  CommonCodeDetailPage,
  CommonCodeEditPage,
  CommonCodeManagementPage,
  CommonHeaderMsgCreatePage,
  CommonHeaderMsgDetailPage,
  CommonHeaderMsgEditPage,
  CommonHeaderMsgManagementPage,
  CommonMessageCreatePage,
  CommonMessageDetailPage,
  CommonMessageSearchPage,
  CreateDeploySystemPage,
  Dashboard,
  DeploySystemManagementPage,
  DetailDeploySystemPage,
  EditDeploySystemPage,
  ExInfoCreatePage,
  ExInfoDetailPage,
  ExInfoEditPage,
  ExInfoManagementPage,
  InterfaceCreatePage,
  InterfaceCreatePageNew,
  InterfaceDetailPage,
  InterfaceIdCreatePage,
  MessageCreatePage,
  MessageDetailPage,
  MessageTypeExInfoCreatePage,
  MessageTypeExInfoDetailPage,
  MessageTypeExInfoEditPage,
  MessageTypeExInfoManagementPage,
  MetaStandardDataDetailPage,
  MetaStandardDataSearchPage,
  MyJobStatusSearchPage,
  SystemCodeManagementPage,
  TemplateDetailPage,
  TemplateManagementPage,
  UserCreatePage,
  UserDetailPage,
  UserEditPage,
  UserLoginHistoryPage,
  UserManagementPage,
} from '@/routes/lazyLoadComponents';

import { RouteItem } from '@/types/route';

export const routes: RouteItem[] = [
  //APPROVAL USER ROUTES
  {
    path: 'integrated-inquiry',
    element: <Outlet />,
    roles: [UserRoleEnum.ROLE_APPROVAL_MANAGER, UserRoleEnum.ROLE_NORMAL],
    child: [
      {
        path: '',
        element: <MyJobStatusSearchPage />,
      },
      {
        path: 'interface/:id',
        element: <InterfaceDetailPage />,
      },
    ],
  },
  {
    path: 'common-message',
    element: <Outlet />,
    roles: [UserRoleEnum.ROLE_APPROVAL_MANAGER, UserRoleEnum.ROLE_NORMAL],
    child: [
      {
        path: '',
        element: <CommonMessageSearchPage />,
      },
      {
        path: 'create',
        element: <CommonMessageCreatePage key="create" />,
      },
      {
        path: ':id',
        element: <CommonMessageDetailPage />,
      },
      {
        path: ':id/edit',
        element: <CommonMessageCreatePage key="edit" />,
      },
    ],
  },
  {
    path: 'meta',
    element: <Outlet />,
    roles: [UserRoleEnum.ROLE_APPROVAL_MANAGER, UserRoleEnum.ROLE_NORMAL],
    child: [
      {
        path: 'standard',
        element: <MetaStandardDataSearchPage />,
      },
      {
        path: 'standard/:id',
        element: <MetaStandardDataDetailPage />,
      },
    ],
  },
  {
    path: 'dashboard',
    element: <Dashboard />,
    roles: [UserRoleEnum.ROLE_APPROVAL_MANAGER, UserRoleEnum.ROLE_NORMAL],
  },

  // NORMAL USER ROUTES
  {
    path: 'message',
    element: <Outlet />,
    roles: [UserRoleEnum.ROLE_NORMAL],
    child: [
      {
        path: 'create',
        element: <MessageCreatePage key="create" />,
      },
    ],
  },
  {
    path: 'interface',
    element: <Outlet />,
    roles: [UserRoleEnum.ROLE_NORMAL],
    child: [
      {
        path: 'create',
        element: <InterfaceCreatePage key="create" />,
      },
      {
        path: 'createNew',
        element: <InterfaceCreatePageNew />,
      },
    ],
  },
  {
    path: 'integrated-inquiry',
    element: <Outlet />,
    roles: [UserRoleEnum.ROLE_NORMAL],
    child: [
      {
        path: 'interface/:id/edit',
        element: <InterfaceCreatePage key="edit" />,
      },
      {
        path: 'message/:id',
        element: <MessageDetailPage />,
      },
      {
        path: 'message/:id/edit',
        element: <MessageCreatePage key="edit" />,
      },
    ],
  },
  {
    path: 'template',
    element: <Outlet />,
    child: [
      {
        path: '',
        element: <TemplateManagementPage />,
      },
      {
        path: ':id',
        element: <TemplateDetailPage />,
      },
    ],
  },

  // ADMIN ROUTES
  {
    path: 'basic-information',
    element: <Outlet />,
    roles: [UserRoleEnum.ROLE_ADMIN],
    child: [
      {
        path: 'common-header-message',
        element: <Outlet />,
        child: [
          {
            path: '',
            element: <CommonHeaderMsgManagementPage />,
          },
          {
            path: 'create',
            element: <CommonHeaderMsgCreatePage />,
          },
          {
            path: ':id',
            element: <CommonHeaderMsgDetailPage />,
          },
          {
            path: ':id/edit',
            element: <CommonHeaderMsgEditPage />,
          },
        ],
      },
      {
        path: 'system-code',
        element: <Outlet />,
        child: [
          {
            path: '',
            element: <SystemCodeManagementPage />,
          },
        ],
      },
      {
        path: 'common-code',
        element: <Outlet />,
        child: [
          {
            path: '',
            element: <CommonCodeManagementPage />,
          },
          {
            path: 'create',
            element: <CommonCodeCreatePage />,
          },
          {
            path: ':id',
            element: <CommonCodeDetailPage />,
          },
          {
            path: ':id/edit',
            element: <CommonCodeEditPage />,
          },
        ],
      },
    ],
  },
  {
    path: 'user',
    element: <Outlet />,
    roles: [UserRoleEnum.ROLE_ADMIN],
    child: [
      {
        path: '',
        element: <UserManagementPage />,
      },
      {
        path: 'create',
        element: <UserCreatePage />,
      },
      {
        path: ':id',
        element: <UserDetailPage />,
      },
      {
        path: ':id/edit',
        element: <UserEditPage />,
      },
    ],
  },
  {
    path: 'user-login-history',
    element: <UserLoginHistoryPage />,
    roles: [UserRoleEnum.ROLE_ADMIN],
  },
  {
    path: 'system',
    element: <Outlet />,
    roles: [UserRoleEnum.ROLE_ADMIN],
    child: [
      {
        path: 'message-type-extended-information',
        element: <Outlet />,
        child: [
          {
            path: '',
            element: <MessageTypeExInfoManagementPage />,
          },
          {
            path: 'create',
            element: <MessageTypeExInfoCreatePage />,
          },
          {
            path: ':id',
            element: <MessageTypeExInfoDetailPage />,
          },
          {
            path: ':id/edit',
            element: <MessageTypeExInfoEditPage />,
          },
        ],
      },
      {
        path: 'extended-information',
        element: <Outlet />,
        child: [
          {
            path: '',
            element: <ExInfoManagementPage />,
          },
          {
            path: 'create',
            element: <ExInfoCreatePage />,
          },
          {
            path: ':id',
            element: <ExInfoDetailPage />,
          },
          {
            path: ':id/edit',
            element: <ExInfoEditPage />,
          },
        ],
      },
      {
        path: 'business-system-setting',
        element: <BusinessSystemSettingPage />,
      },
      {
        path: 'interface-id-setup',
        element: <InterfaceIdCreatePage />,
      },
      {
        path: 'deploy',
        element: <Outlet />,
        child: [
          {
            path: '',
            element: <DeploySystemManagementPage />,
          },
          {
            path: 'create',
            element: <CreateDeploySystemPage />,
          },
          {
            path: ':id',
            element: <DetailDeploySystemPage />,
          },
          {
            path: ':id/edit',
            element: <EditDeploySystemPage />,
          },
        ],
      },
    ],
  },
  {
    path: 'demo',
    element: <Outlet />,
    child: [
      {
        path: 'table-view',
        element: <CommonComponentExamples />,
      },
      {
        path: 'table-form',
        element: <TableFormExample />,
      },
      {
        path: 'message-mapping',
        element: <MessageMappingDemo />,
      },
      {
        path: 'api',
        element: <Api />,
      },
      {
        path: 'confirm-modal',
        element: <ConfirmModalDemo />,
      },
      {
        path: 'form-modal',
        element: <FormModalDemo />,
      },
      {
        path: 'page-layout',
        element: <PageLayout />,
      },
      {
        path: 'form',
        element: <FormUsage />,
      },
      {
        path: 'icon',
        element: <IconPage />,
      },
    ],
  },
];
