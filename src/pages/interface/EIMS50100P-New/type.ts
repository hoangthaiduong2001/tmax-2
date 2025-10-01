import { UseFormReturn } from 'react-hook-form';

import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

import {
  IncludeMessageDto,
  MessageExtendedPropertyDto,
  MessageFieldDto,
  PropertyDto,
  SaveMappingRequestDto,
  SaveMessageCommonMessageRequestDto,
  SaveMessageParentMessageRequestDto,
} from '@/apis/generated/data-contracts';
import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { errorMessages } from '@/constants/errorMessage';

export type TSystemPath = 'sourceSystem' | 'targetSystem';

export type TMessagePath = 'requestMessage' | 'responseMessage';

class CommonMessageRelationDetailModel {
  resourceId?: number;
  messageId?: string;
  name?: string;
  sequence?: number;
  format?: string;
  messageFields?: MessageFieldDto[];
}

class BasicInformationModel {
  @IsNotBlank({ message: errorMessages.required })
  interfaceId: string;

  @IsNotBlank({ message: errorMessages.required })
  channelCode: string;

  @IsNotBlank({ message: errorMessages.required })
  serialNumber: string;

  comments?: string;
  version?: number;

  @IsNotBlank({ message: errorMessages.required })
  category: string;

  @IsNotBlank({ message: errorMessages.required })
  processingClassification: string;

  @IsNotBlank({ message: errorMessages.required })
  processingMethod: string;

  @IsNotBlank({ message: errorMessages.required })
  transmissionType: string;

  @IsNotBlank({ message: errorMessages.required })
  cycle: string;
}

class SystemRequestDtoModel {
  systemCode?: string;
  propertyList?: PropertyDto[];

  @ValidateNested()
  @Type(() => MessageRequestModel)
  requestMessage: MessageRequestModel;

  @ValidateNested()
  @Type(() => MessageRequestModel)
  responseMessage: MessageRequestModel;
}

export class MessageFieldModel {
  resourceId?: number;
  level: number;
  sequence: number;
  physicalName: string;
  logicalName: string;
  fieldType: string;
  length?: string;
  decimalSize?: string;
  arraySize?: string;
  comments?: string;
  mask?: string;
  defaultValue?: string;
  encryption?: string;
  include?: IncludeMessageDto;
  properties?: MessageExtendedPropertyDto[];
  additionalProperties?: string;
}

class MessageRequestModel {
  resourceId?: number;
  messageId: string;
  name?: string;
  comments?: string;
  type: string; // SaveMessageRequestTypeEnum; // need to modify when submit
  totalLength?: number; // prop need to remove when submit
  version?: number;

  properties?: { [key: string]: string };

  isCreatedByInterface?: string; // boolean;
  interfaceType?: string;
  externalAgencyCode?: string;
  businessSystemCode?: string;
  inUse?: string; //  boolean;
  parentMessages?: SaveMessageParentMessageRequestDto[];
  commonMessages?: SaveMessageCommonMessageRequestDto[];

  @ValidateNested({ each: true })
  @Type(() => MessageFieldModel)
  messageFields?: MessageFieldModel[]; // SaveMessageFieldRequestDto[]; // need to modify when submit

  messageType?: string;

  useCommonMessage?: string; // prop need to remove when submit
  useTopMessage?: string; // prop need to remove when submit
}

export class ExtendedPropertiesTableModel {
  @IsNotBlank({ message: errorMessages.required })
  key: string;

  @IsNotBlank({ message: errorMessages.required })
  value: string;
}
export class InterfaceModel {
  @ValidateNested()
  @Type(() => BasicInformationModel)
  basicInformation: BasicInformationModel;

  extendsBasicInformation: {
    [key: string]: string;
  };

  @ValidateNested()
  @Type(() => SystemRequestDtoModel)
  sourceSystem: SystemRequestDtoModel;

  @ValidateNested()
  @Type(() => SystemRequestDtoModel)
  targetSystem: SystemRequestDtoModel;

  requestMapping?: SaveMappingRequestDto;
  responseMapping?: SaveMappingRequestDto;

  @ValidateNested({ each: true })
  @Type(() => ExtendedPropertiesTableModel)
  extendedPropertiesTable: ExtendedPropertiesTableModel[];

  @ValidateNested({ each: true })
  @Type(() => CommonMessageRelationDetailModel)
  CommonHeaderMessage?: CommonMessageRelationDetailModel[];

  @ValidateNested({ each: true })
  @Type(() => CommonMessageRelationDetailModel)
  HeaderHeaderMessage?: CommonMessageRelationDetailModel[];
}

export interface IControl {
  controlForm: UseFormReturn<InterfaceModel>;
}
