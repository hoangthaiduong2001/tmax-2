import {
  DeployServerPageQueryDto,
  DeployServerPageQueryTypesEnum,
  DeploySystemInfoDto,
} from '@/apis/generated/data-contracts';

import { Modify } from '@/types/utils';

export type FilterProps = {
  onChange: (formValue: DeployManagerFormType) => void;
  defaultConditions?: DeployServerPageQueryDto;
};

export type DeployManagerFilterRequest = {
  types?: DeployServerPageQueryTypesEnum[];
  deployServerCode?: string;
  deployServerCodeName?: string;
  creator?: string;
  inUse?: boolean;
};

export type DeployManagerFormType = Modify<
  DeployManagerFilterRequest,
  {
    types: '' | DeployServerPageQueryTypesEnum[];
    inUse: string;
  }
>;

export type DeployManagerConditionType = {
  deployServerCode?: string;
  deployServerCodeName?: string;
  creator?: string;
};

export type DeploySystemTableDto = Modify<
  DeploySystemInfoDto,
  {
    typeDetail?: string;
  }
>;
