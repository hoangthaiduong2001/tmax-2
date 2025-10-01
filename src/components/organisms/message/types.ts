import { ReactNode } from 'react';
import { UseFormReturn } from 'react-hook-form';

import { MessageFieldDto, MessageTypeFieldDto } from '@/apis/generated/data-contracts';
import { MessageExtendedPropertyModel } from '@/pages/message/EIMS40100P/model';
import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { BooleanString } from '@/constants/enum';
import { errorMessages } from '@/constants/errorMessage';
import { Modify } from '@/types/utils';

export enum EBasicInfoType {
  MESSAGE = 'MESSAGE',
  COMMON_MESSAGE = 'COMMON_MESSAGE',
}

export class BasicInfoModel {
  @IsNotBlank({ message: errorMessages.required })
  id: string;

  @IsNotBlank({ message: errorMessages.required })
  name: string;

  totalLength: number;

  @IsNotBlank({ message: errorMessages.required })
  inUse: BooleanString;

  explanation: string;

  versionInformation: number;

  messageType: string;

  extended?: MessageExtendedPropertyModel[];

  // @IsNotBlank({ message: errorMessages.required })
  businessSystemCode: string;
  useCommonMessage?: BooleanString;
  useTopMessage?: BooleanString;
}

export interface IBasicInfo {
  formRef: UseFormReturn<BasicInfoModel>;
  type: EBasicInfoType;
  extendedProperties: MessageTypeFieldDto[];
  isRegistered: boolean;
  children?: ReactNode;
  defaultValue?: BasicInfoModel;
}

export type TableViewMessageFieldDto = Modify<
  MessageFieldDto,
  {
    repeatType?: string;
    metaCheck?: string;
  }
>;
