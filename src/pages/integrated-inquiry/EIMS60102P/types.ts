import { BusinessSystemDetailDto, MessageFieldDto } from '@/apis/generated/data-contracts';

import { IOption } from '@/types/common';

interface IInterfaceBasicInfo {
  interfaceType?: string;
  handlingType?: string;
  responseType?: string;
}

export interface IInterfaceDetail {
  state?: string;
  channelCode?: string;
  serialNumber?: string;
  version?: number;
  interfaceId?: string;
  comments?: string;
  basicInfo?: IInterfaceBasicInfo;
  ExtendedProperties?: IOption<string>[];
  CommonHeaderMessage?: MessageFieldDto[];
  targetSystem?: BusinessSystemDetailDto;
  sourceSystem?: BusinessSystemDetailDto;
}
