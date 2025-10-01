import { UserInfoDto, UserPageQueryRoleEnum } from '@/apis/generated/data-contracts';

import { BooleanString } from '@/constants/enum';
import { Modify } from '@/types/utils';

export type UserFilterRequest = {
  role?: UserPageQueryRoleEnum;
  isLocked?: boolean;
  id?: string;
  name?: string;
  partName?: string;
};

export type UserTableDto = Modify<
  UserInfoDto,
  {
    isLocked: string;
    role: string;
  }
>;

export type UserFilterFormType = Modify<
  UserFilterRequest,
  {
    isLocked: BooleanString | 'ALL';
    role: UserPageQueryRoleEnum | 'ALL';
  }
>;
