import { RegisterUserRequestRoleEnum } from '@/apis/generated/data-contracts';
import { UserModel } from '@/pages/user-manage/EIMS90102P/models';
import { paths } from '@/routes/paths';

import { BooleanString } from '@/constants/enum';
import { TBreadcrumb } from '@/types/breadcrumb';
import { IOption } from '@/types/common';

export const userFormDefaultValues: UserModel = {
  id: '',
  companyName: '',
  confirmPassword: '',
  contactNumber: '',
  email: '',
  inUse: BooleanString.TRUE,
  isLocked: BooleanString.FALSE,
  name: '',
  partName: '',
  password: '',
  phoneNumber: '',
  positionName: '',
  role: RegisterUserRequestRoleEnum.ROLE_NORMAL,
};

export const userCreateBreadcrumbs: TBreadcrumb[] = [
  {
    title: '사용자 관리',
    path: paths.user.index,
  },
  {
    title: '사용자 관리',
    path: paths.user.index,
  },
  {
    title: '사용자 등록',
    path: paths.user.create,
  },
];

export const userTypesOptions: IOption<RegisterUserRequestRoleEnum>[] = [
  {
    label: '일반사용자',
    value: RegisterUserRequestRoleEnum.ROLE_NORMAL,
  },
  {
    label: '결재승인자',
    value: RegisterUserRequestRoleEnum.ROLE_APPROVAL_MANAGER,
  },
  {
    label: '관리자',
    value: RegisterUserRequestRoleEnum.ROLE_ADMIN,
  },
];

export const lockOptions: IOption<string>[] = [
  {
    label: '잠금',
    value: BooleanString.TRUE,
  },
  {
    label: '잠금해제',
    value: BooleanString.FALSE,
  },
];
