import { UserRoleEnum } from '@/apis/generated/data-contracts';

import { IOption } from '@/types/common';

export const roleOptions: IOption[] = [
  { value: UserRoleEnum.ROLE_ADMIN, label: '관리자' },
  { value: UserRoleEnum.ROLE_APPROVAL_MANAGER, label: '결재승인자' },
  { value: UserRoleEnum.ROLE_NORMAL, label: '일반사용자' },
];
