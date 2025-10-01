import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Type } from 'class-transformer';
import { MaxLength, ValidateIf, ValidateNested } from 'class-validator';

import { SaveMessageFieldRequestFieldTypeEnum } from '@/apis/generated/data-contracts';
import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { interfaceType } from '@/constants/common';
import { errorMessages } from '@/constants/errorMessage';

class CommonHeaderMessageCreateModel {
  sequence: number;
  level: number;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(50, { message: errorMessages.maxLength(50) })
  physicalName: string;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(50, { message: errorMessages.maxLength(50) })
  logicalName: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  fieldType: string;

  @IsNotBlank({ message: errorMessages.required })
  @ValidateIf((values) => [SaveMessageFieldRequestFieldTypeEnum.GROUP].includes(values.fieldType))
  length: string;

  decimalSize: string;

  defaultValue: string;

  repeatType: string;

  arraySize: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  mask: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  encryption: string;

  metaCheck: string;
}

export class CreateCommonMessageHeaderModel {
  @ValidateNested({ each: true })
  @Type(() => CommonHeaderMessageCreateModel)
  formData: CommonHeaderMessageCreateModel[];

  @MaxLength(50, { message: errorMessages.maxLength(50) })
  @IsNotBlank({ message: errorMessages.required })
  messageId: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  @IsNotBlank({ message: errorMessages.required })
  name: string;

  totalLength: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  @IsNotBlank({ message: errorMessages.required })
  inUse: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  comments: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  interfaceType: string;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  @ValidateIf((values) => values.interfaceType === interfaceType.FEP)
  externalAgencyCode: string;

  externalAgencyCodeName?: string;
}

export const createMessageHeaderResolver = classValidatorResolver(CreateCommonMessageHeaderModel);
