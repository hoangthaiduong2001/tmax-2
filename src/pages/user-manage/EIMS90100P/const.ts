import { UserPageQueryRoleEnum } from '@/apis/generated/data-contracts';
import { UserTableDto } from '@/pages/user-manage/EIMS90100P/types';
import { paths } from '@/routes/paths';

import { BooleanString } from '@/constants/enum';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption, TFilterCondition } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export const userListBreadcrumbs: TBreadcrumb[] = [
  {
    title: '사용자 관리',
    path: paths.user.index,
  },
  {
    title: '사용자 관리',
    path: paths.user.index,
  },
];

export const userRoleOptions: IOption[] = [
  {
    label: '전체',
    value: 'ALL',
  },
  {
    label: '일반사용자',
    value: UserPageQueryRoleEnum.ROLE_NORMAL,
  },
  {
    label: '결재승인자',
    value: UserPageQueryRoleEnum.ROLE_APPROVAL_MANAGER,
  },
  {
    label: '관리자',
    value: UserPageQueryRoleEnum.ROLE_ADMIN,
  },
];

export const roleEnumToString = {
  [UserPageQueryRoleEnum.ROLE_NORMAL]: '일반사용자',
  [UserPageQueryRoleEnum.ROLE_APPROVAL_MANAGER]: '결재승인자',
  [UserPageQueryRoleEnum.ROLE_ADMIN]: '관리자',
};

export const userLockedOptions: IOption[] = [
  {
    label: '전체',
    value: 'ALL',
  },
  {
    label: '잠금해제',
    value: BooleanString.FALSE,
  },
  {
    label: '잠금',
    value: BooleanString.TRUE,
  },
];

export const conditionOptions: IOption[] = [
  {
    label: '사용자명',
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

export const userColumnOptions: ITableViewColumnOption<UserTableDto>[] = [
  {
    field: 'id',
    label: '사용자 ID',
    sortable: false,
  },
  {
    field: 'name',
    label: '사용자명',
    sortable: true,
  },
  {
    field: 'partName',
    label: '부서명',
    sortable: true,
  },
  {
    field: 'phoneNumber',
    label: '연락처',
    sortable: false,
  },
  {
    field: 'role',
    label: '권한',
    sortable: false,
  },
  {
    field: 'isLocked',
    label: '잠금',
    sortable: false,
  },
  {
    field: 'creationDate',
    label: '생성일',
    sortable: true,
  },
];

export const userFormDefaultCondition: TFilterCondition = { key: 'name', value: '' };
