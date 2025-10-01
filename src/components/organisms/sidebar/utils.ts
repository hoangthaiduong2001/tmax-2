import { adminMenu, approvalUserMenu, normalUserMenu } from '@/components/organisms/sidebar/menu';
import { TMenu } from '@/components/organisms/sidebar/types';

import { UserRoleEnum } from '@/apis/generated/data-contracts';

export const getMenuWithRole = (role: UserRoleEnum | undefined): TMenu[] => {
  switch (role) {
    case UserRoleEnum.ROLE_ADMIN:
      return adminMenu;
    case UserRoleEnum.ROLE_APPROVAL_MANAGER:
      return approvalUserMenu;
    case UserRoleEnum.ROLE_NORMAL:
      return normalUserMenu;
    default:
      return [];
  }
};
