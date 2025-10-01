import { UserInfoDto } from '@/apis/generated/data-contracts';

import { TBreadcrumb } from '@/types/breadcrumb';
import { ITableViewColumnOption } from '@/types/tableView';

export const apiBreadcrumbs: TBreadcrumb[] = [
  {
    title: 'Demo',
    path: '/demo',
  },
  {
    title: 'Api',
    path: '/demo/api',
  },
];

export const columnOptions: ITableViewColumnOption<UserInfoDto>[] = [
  {
    field: 'id',
    label: 'ID',
  },
  {
    field: 'name',
    label: 'Name',
  },
  {
    field: 'role',
    label: 'Role',
  },
];
