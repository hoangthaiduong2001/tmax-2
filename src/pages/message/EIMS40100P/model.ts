import { Type } from 'class-transformer';
import { MaxLength, ValidateNested } from 'class-validator';

import { TMessageFieldDto } from '@/components/organisms/commonMessageTableForm/type';

import {
  MessageExtendedPropertyDto,
  SaveMessageCommonMessageRequestDto,
  SaveMessageParentMessageRequestDto,
} from '@/apis/generated/data-contracts';
import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { BooleanString } from '@/constants/enum';
import { errorMessages } from '@/constants/errorMessage';

export class MessageBasicInfoModel {
  resourceId: number;

  @IsNotBlank({ message: errorMessages.required })
  id: string;

  @MaxLength(10, { message: 'Name must not exceed 10 characters' })
  @IsNotBlank({ message: errorMessages.required })
  name: string;

  totalLength: number;

  @IsNotBlank({ message: errorMessages.required })
  inUse: BooleanString;

  comments: string;

  version?: number;

  @IsNotBlank({ message: errorMessages.required })
  messageType: string;

  @IsNotBlank({ message: errorMessages.required })
  businessSystemCode: string;
  useCommonMessage?: BooleanString;
  useTopMessage?: BooleanString;

  extended?: MessageExtendedPropertyDto[];

  commonMessages?: SaveMessageCommonMessageRequestDto[];
  topMessages?: SaveMessageParentMessageRequestDto[];
  messageFields: TMessageFieldDto[];
}

export class MessageExtendedPropertyModel {
  [fieldName: string]: string;
}

export class MessageDetailModel {
  @IsNotBlank({ message: errorMessages.required })
  physicalName: string;

  @IsNotBlank({ message: errorMessages.required })
  logicalName: string;

  fieldType: string;
  length: string;
  decimal: string;
  default: string;
  repeatType: string;
  repeatTimes: string;
  masking: string;
  fieldEncrypt: string;
  metaCheck: string;
}

export class TableModel {
  @ValidateNested({ each: true })
  @Type(() => MessageDetailModel)
  formData!: MessageDetailModel[];
}
