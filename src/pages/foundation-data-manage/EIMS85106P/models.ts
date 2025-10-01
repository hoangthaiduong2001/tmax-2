import { classValidatorResolver } from '@hookform/resolvers/class-validator';
import { Type } from 'class-transformer';
import { IsNotEmpty, ValidateNested } from 'class-validator';

class CommonHeaderMessageUpdateModel {
  sequence: number;

  @IsNotEmpty()
  level: number;

  physicalName: string;

  logicalName: string;

  @IsNotEmpty()
  fieldType: string;

  length: string;
  decimalSize: string;
  defaultValue: string;
  comments: string;
  arraySize: string;
  mask: string;
  encryption: string;
  include: string;
}

class UpdateCommonMessageHeaderTableModel {
  @ValidateNested({ each: true })
  @Type(() => CommonHeaderMessageUpdateModel)
  formData!: CommonHeaderMessageUpdateModel[];
}

export const updateMessageHeaderResolver = classValidatorResolver(UpdateCommonMessageHeaderTableModel);
