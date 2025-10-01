import { UserLoginHistoryDto } from '@/apis/generated/data-contracts';
import { paths } from '@/routes/paths';

import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption, TFilterCondition } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const userLoginHistoryBreadcrumbs: TBreadcrumb[] = [
  {
    title: '사용자 관리',
    path: paths.user.index,
  },
  {
    title: '로그인 이력',
    path: paths.user.loginHistory,
  },
];

export const conditionOptions: IOption[] = [
  {
    label: '사용자이름',
    value: 'name',
  },
  {
    label: '사용자ID',
    value: 'id',
  },
  {
    label: '부서명',
    value: 'partName',
  },
];

export const loginHistoryColumnOptions: ITableViewColumnOption<UserLoginHistoryDto>[] = [
  {
    field: 'userId',
    label: '사용자 ID',
    sortable: false,
  },
  {
    field: 'userName',
    label: '이름',
    sortable: false,
  },
  {
    field: 'userPartName',
    label: '부서명',
    sortable: false,
  },
  {
    field: 'accessIp',
    label: '접속IP',
    sortable: false,
  },
  {
    field: 'loginDate',
    label: '접속일시',
    sortable: true,
  },
];

export const defaultCondition: TFilterCondition = { key: 'name', value: '' };
