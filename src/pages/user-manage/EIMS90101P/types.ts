import { UserInfoDto } from '@/apis/generated/data-contracts';

import { Modify } from '@/types/utils';

export type UserLoginHistoryFilterRequest = {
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
