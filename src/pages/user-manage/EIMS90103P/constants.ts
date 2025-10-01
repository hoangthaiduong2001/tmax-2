import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';

export const userDetailBreadCrumbs: TBreadcrumb[] = [
  {
    title: '사용자 관리',
    path: paths.user.index,
  },
  {
    title: '사용자 관리',
    path: paths.user.index,
  },
  {
    title: '사용자 상세',
    path: paths.user.detail,
  },
];

export const userEditBreadCrumbs: TBreadcrumb[] = [
  {
    title: '사용자 관리',
    path: paths.user.index,
  },
  {
    title: '사용자 관리',
    path: paths.user.index,
  },
  {
    title: '사용자 편집',
    path: paths.user.edit,
  },
];
