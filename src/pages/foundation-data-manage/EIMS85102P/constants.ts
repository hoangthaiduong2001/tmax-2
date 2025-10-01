import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';

export const systemCodeManagementBreadcrumbs: TBreadcrumb[] = [
  {
    title: '기초정보관리',
    path: paths.basicInformation.index,
  },
  {
    title: '시스템코드 관리',
    path: paths.basicInformation.systemCode.index,
  },
];
