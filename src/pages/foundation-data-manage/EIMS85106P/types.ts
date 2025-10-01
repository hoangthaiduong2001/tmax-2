import { ReactNode } from 'react';

import { TMessageFieldDto } from '@/components/organisms/commonMessageTableForm/type';

import { UpdateMessageRequestDto } from '@/apis/generated/data-contracts';

import { Modify } from '@/types/utils';

export type TDeleteCommonHeaderMessagePayloadDto = {
  resourceId: number;
};

type TUpdateMessageRequestDto = Modify<
  UpdateMessageRequestDto,
  {
    messageFields: TMessageFieldDto[];
  }
>;

export type TUpdateCommonHeaderMessagePayloadDto = {
  resourceId: number;
  data: TUpdateMessageRequestDto;
};

export type IBasicInfoCommonHeaderMessageDetail = {
  data: {
    interfaceType?: string;
    externalAgencyCode?: string;
    messageId?: string;
    name?: string;
    inUse?: string;
    comments?: string;
    length?: string;
    externalAgencyCodeName?: string;
  };
  children?: ReactNode;
};
