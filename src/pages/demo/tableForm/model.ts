import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Type } from 'class-transformer';
import { ValidateIf, ValidateNested } from 'class-validator';

import { SaveMessageFieldRequestFieldTypeEnum } from '@/apis/generated/data-contracts';
import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { errorMessages } from '@/constants/errorMessage';

class CommonHeaderMessageCreateModel {
  sequence: number;
  level: number;
  physicalName: string;
  logicalName: string;

  @IsNotBlank()
  fieldType: string;

  @IsNotBlank({ message: errorMessages.required })
  @ValidateIf((values) =>
    [SaveMessageFieldRequestFieldTypeEnum.GROUP, SaveMessageFieldRequestFieldTypeEnum.INCLUDE].includes(
      values.fieldType
    )
  )
  length: string;

  decimalSize: string;
  defaultValue: string;
  comments: string;
  arraySize: string;
  mask: string;
  encryption: string;
  include: string;
  properties: string;
}

class CreateCommonMessageHeaderTableModel {
  @ValidateNested({ each: true })
  @Type(() => CommonHeaderMessageCreateModel)
  formData!: CommonHeaderMessageCreateModel[];
}

export const createMessageHeaderResolver = classValidatorResolver(CreateCommonMessageHeaderTableModel);
