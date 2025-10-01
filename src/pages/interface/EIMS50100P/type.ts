import { UseFormReturn } from 'react-hook-form';

import { Type } from 'class-transformer';
import { MaxLength, ValidateNested } from 'class-validator';

import { TMessageFieldDto } from '@/components/organisms/commonMessageTableForm/type';

import {
  CommonMessageRelationDetailDto,
  ErrorResponseDto,
  ParentMessageRelationDetailDto,
  SaveMappingRequestDto,
} from '@/apis/generated/data-contracts';
import { MessageExtendedPropertyModel } from '@/pages/message/EIMS40100P/model';
import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { BooleanString } from '@/constants/enum';
import { errorMessages } from '@/constants/errorMessage';

class BasicInformationModel {
  @IsNotBlank({ message: errorMessages.required })
  category: string;

  @IsNotBlank({ message: errorMessages.required })
  processingClassification: string;

  @IsNotBlank({ message: errorMessages.required })
  processingMethod: string;
}
export class ExtendedPropertiesModel {
  sequence?: number;
  label: string;
  key: string;
  value: string;
  type: string;
}

export class BasicInfoExtendedProperties {
  [key: string]: string | number;
}

export class InterfaceModel {
  @IsNotBlank({ message: errorMessages.required })
  interfaceId: string;

  @IsNotBlank({ message: errorMessages.required })
  channelCode: string;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(10, { message: errorMessages.maxLength(10) })
  serialNumber: string;

  version: number;
  comments: string;

  targetSystem: SystemProps;
  sourceSystem: SystemProps;

  @ValidateNested()
  @Type(() => BasicInformationModel)
  basicInformation: BasicInformationModel;

  basicInfoExtendedProperties?: ExtendedPropertiesModel[];

  @ValidateNested()
  @Type(() => ExtendedPropertiesModel)
  ExtendedProperties: ExtendedPropertiesModel[];

  CommonHeaderMessage: { [key: string]: string };

  requestMapping?: SaveMappingRequestDto;
  responseMapping?: SaveMappingRequestDto;
}

export class SystemProps {
  code: string;

  @ValidateNested()
  @Type(() => ExtendedPropertiesModel)
  properties: ExtendedPropertiesModel[];
  extendedProperties?: ExtendedPropertiesModel[];
  requestMessage: MessageBasicInformationProps;
  responseMessage: MessageBasicInformationProps;
}

export interface MessageBasicInformationProps {
  resourceId?: number;
  messageId?: string;
  name?: string;
  totalLength?: number;
  messageType: string;
  properties?: MessageExtendedPropertyModel[];
  comments?: string;
  version?: number;
  useCommonMessage: BooleanString;
  useTopMessage: BooleanString;
  messageFields?: TMessageFieldDto[];
  commonMessageList?: CommonMessageRelationDetailDto[];
  parentMessageList?: ParentMessageRelationDetailDto[];
}

export interface IControl {
  controlForm: UseFormReturn<InterfaceModel>;
  openMappingModal?: () => void;
  onErrorRegister?: (data: ErrorResponseDto) => void;
}

class systemMessageModel {
  requestMessage: string;
  responseMessage: string;
}

class systemModel {
  targetSystem: systemMessageModel;
  sourceSystem: systemMessageModel;
}
export class triggerModel {
  targetSystem: systemMessageModel;
  sourceSystem: systemMessageModel;
  metaCheck?: systemModel;
  mappingRefetchKey?: string;
}

export type TSystemPath = 'sourceSystem' | 'targetSystem';

export type TMessagePath = 'requestMessage' | 'responseMessage';
