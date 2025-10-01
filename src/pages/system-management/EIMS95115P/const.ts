import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';

export const templateDetailFields = [
  {
    label: '메시지 ID',
    fieldName: 'modifyDate',
  },
  {
    label: '메시지명',
    fieldName: 'manage1',
  },
  {
    label: '등록일시',
    fieldName: 'cretaeDate',
  },
  {
    label: '메시지명',
    fieldName: 'manage2',
  },
];

export const templateDetailBreadcrumb: TBreadcrumb[] = [
  {
    title: '양식 관리',
    path: paths.template.index,
  },
  {
    title: '양식 상세',
    path: paths.template.detail,
  },
];
