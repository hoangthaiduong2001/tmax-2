import { MessageInfoDto, StatesEnum, TypeEnum } from '@/apis/generated/data-contracts';

import { Modify } from '@/types/utils';

export type FilterProps = {
  onChange: (formValue: CmHeaderMessageFilterFormType) => void;
  defaultConditions: CommonHeaderMessageRequest;
};

export type CommonHeaderMessageRequest = {
  type: TypeEnum;
  interfaceType?: string;
  messageId?: string;
  name?: string;
  creator?: string;
  pageNumber?: number;
  pageSize?: number;
  inUse?: boolean;
  externalAgencyCode?: string;
  states?: StatesEnum[];
};

type T = Pick<CommonHeaderMessageRequest, 'interfaceType' | 'externalAgencyCode' | 'inUse' | 'states'> & {
  dropdownName: string;
  dropdownValue: string;
};

export type CmHeaderMessageFilterFormType = Modify<
  T,
  {
    externalAgencyCode: {
      name: string;
      code: string;
    };
  }
>;

export type CommonHeaderMessageTableDto = Modify<
  MessageInfoDto,
  {
    inUse: string;
  }
>;

export enum EStates {
  SAVED = '저장완료',
  REGISTERED = '등록완료',
}
