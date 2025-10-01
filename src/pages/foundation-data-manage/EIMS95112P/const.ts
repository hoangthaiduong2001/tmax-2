import { CommonCodePropertyDto } from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';
import { ITableViewColumnOption } from '@/types/tableView';

export const commonCodeDetailColumnOptions: ITableViewColumnOption<CommonCodePropertyDto>[] = [
  {
    field: 'code',
    label: 'ID',
    type: 'text',
    width: 288,
  },
  {
    field: 'name',
    label: '필드명',
    type: 'text',
    width: 288,
  },
  {
    field: 'comments',
    label: '설명	',
    type: 'text',
    width: 288,
  },
  {
    field: 'attribute',
    label: '속성',
    type: 'text',
    width: 288,
  },
];

export const detailCommonCodeBreadcrumbs: TBreadcrumb[] = [
  {
    title: '기초정보 관리',
    path: paths.basicInformation.index,
  },
  {
    title: '공통코드 관리',
    path: paths.basicInformation.commonCode.index,
  },
  {
    title: '공통코드 상세',
    path: paths.basicInformation.commonCode.detail,
  },
];
