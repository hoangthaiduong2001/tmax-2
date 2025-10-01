import { TMenu } from '@/components/organisms/sidebar/types';

import {
  BasicInformationIcon,
  CommonMessageIcon,
  DesktopWindowsIcon,
  IntegrateInquiryIcon,
  InterfaceIcon,
  MessageIcon,
  MetaIcon,
  PersonIcon,
  TemplateIcon,
} from '@/assets/icons';
import { paths } from '@/routes/paths';

const approvalUserMenu: TMenu[] = [
  {
    label: '통합조회',
    icon: <IntegrateInquiryIcon />,
    id: 'integratedInquiry',
    path: paths.integratedInquiry.index,
  },
  {
    label: '공통메시지 관리',
    icon: <CommonMessageIcon />,
    id: 'commonMessageManagement',
    path: paths.commonMessage.index,
  },
  {
    label: '메타',
    icon: <MetaIcon />,
    id: 'meta',
    path: paths.meta.index,
  },
];

const normalUserMenu: TMenu[] = [
  {
    label: '메시지 등록',
    id: 'messageCreate',
    icon: <MessageIcon />,
    path: paths.message.create,
  },
  {
    label: '인터페이스 등록',
    icon: <InterfaceIcon />,
    id: 'interfaceCreate',
    path: paths.interface.create,
  },
  ...approvalUserMenu,
  {
    label: '양식관리',
    icon: <TemplateIcon />,
    id: 'templateManagement',
    path: paths.template.index,
  },
];

const adminMenu: TMenu[] = [
  {
    label: '기초정보 관리',
    icon: <BasicInformationIcon />,
    id: 'basicInformationManagement',
    child: [
      {
        label: '공통헤더 메시지 관리',
        id: 'commonHeaderMessageManagement',
        path: paths.basicInformation.commonHeaderMessage.index,
      },
      {
        label: '시스템코드 관리',
        id: 'systemCodeManagement',
        path: paths.basicInformation.systemCode.index,
      },
      {
        label: '공통코드 관리',
        id: 'commonCodeManagement',
        path: paths.basicInformation.commonCode.index,
      },
    ],
  },
  {
    label: '사용자 관리',
    icon: <PersonIcon />,
    id: 'user',
    child: [
      {
        label: '사용자 관리',
        id: 'userManagement',
        path: paths.user.index,
      },
      {
        label: '사용자 로그인 이력',
        id: 'userLoginHistory',
        path: paths.user.loginHistory,
      },
    ],
  },
  {
    label: '시스템 관리',
    icon: <DesktopWindowsIcon />,
    id: 'systemManagement',
    child: [
      {
        label: '메시지 타입 확장정보 관리',
        id: 'messageTypeExtendedInformation',
        path: paths.system.messageTypeExtendedInformation.index,
      },
      {
        label: '확장정보 관리',
        id: 'extendedInformation',
        path: paths.system.extendedInformation.index,
      },
      {
        label: '업무시스템체계 설정',
        id: 'workSystemSetup',
        path: paths.system.businessSystemSetting,
      },
      {
        label: '인터페이스 ID 설정',
        id: 'interfaceIdSetup',
        path: paths.system.interfaceId,
      },
      {
        label: '배포시스템 관리',
        id: 'deploySystemManagement',
        path: paths.system.deploySystem.index,
      },
    ],
  },
  ...normalUserMenu,
  {
    label: 'Demo',
    id: 'demo',
    child: [
      {
        id: 'demoTableView',
        label: 'Table View',
        path: '/demo/table-view',
      },
      {
        id: 'demoTableForm',
        label: 'Table Form',
        path: '/demo/table-form',
      },
      {
        id: 'demoCallApi',
        label: 'API',
        path: '/demo/api',
      },
      {
        id: 'demoConfirmModal',
        label: 'Confirm Modal',
        path: '/demo/confirm-modal',
      },
      {
        id: 'demoFormModal',
        label: 'Form Modal',
        path: '/demo/form-modal',
      },
      {
        id: 'demoPageLayout',
        label: 'Page Layout',
        path: '/demo/page-layout',
      },
      {
        id: 'demoForm',
        label: 'Form',
        path: '/demo/form',
      },
      {
        id: 'demoIcon',
        label: 'Icon',
        path: '/demo/icon',
      },
    ],
  },
];

export { adminMenu, approvalUserMenu, normalUserMenu };
