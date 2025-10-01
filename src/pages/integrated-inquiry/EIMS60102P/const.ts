import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';

export const interfaceDetailBreadcrumbs: TBreadcrumb[] = [
  {
    title: '통합조회',
    path: paths.integratedInquiry.index,
  },
  {
    title: '인터페이스 상세',
    path: paths.integratedInquiry.interfaceDetail,
  },
];
