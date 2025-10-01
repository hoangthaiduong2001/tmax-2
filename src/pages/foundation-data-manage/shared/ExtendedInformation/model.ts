import { Type } from 'class-transformer';
import { IsNotEmpty, IsOptional, MaxLength, ValidateIf, ValidateNested } from 'class-validator';

import {
  CreateMessageTypeFieldRequestInputTypeEnum,
  CreateMessageTypeFieldRequestTypeEnum,
  FieldOptionDto,
} from '@/apis/generated/data-contracts';
import IsOnlyNumber from '@/utils/decorators/IsOnlyNumber';
import IsTypeForOptionList from '@/utils/decorators/IsValidOptionList';

import { BooleanString } from '@/constants/enum';
import { errorMessages } from '@/constants/errorMessage';

export class BasicInfoModel {
  @IsNotEmpty({ message: errorMessages.required })
  messageType?: string;

  messageTypeName?: string;

  @IsOnlyNumber({ message: errorMessages.onlyNumber })
  priority: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  comments: string;

  inUse: string;
}

export class ExInfoModel {
  type: CreateMessageTypeFieldRequestTypeEnum;

  @IsNotEmpty({ message: errorMessages.required })
  code: string;

  name: string;

  referencingCommonCode: boolean | BooleanString;

  sequence: number;

  @IsOptional()
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  comments?: string | undefined;

  @ValidateIf((value: ExInfoModel) => {
    if (value.referencingCommonCode) {
      return false;
    } else {
      return (
        value.inputType !== CreateMessageTypeFieldRequestInputTypeEnum.READ_ONLY &&
        value.inputType !== CreateMessageTypeFieldRequestInputTypeEnum.TEXT
      );
    }
  })
  @IsTypeForOptionList({ message: '단건 입력: A, B; 다건 입력: A, B; C, D;' })
  @IsNotEmpty({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  optionList?: FieldOptionDto[] | string;

  @IsNotEmpty({ message: errorMessages.required })
  inputType: CreateMessageTypeFieldRequestInputTypeEnum;

  @ValidateIf((value: ExInfoModel) => {
    return value.inputType === CreateMessageTypeFieldRequestInputTypeEnum.READ_ONLY;
  })
  @IsNotEmpty({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  defaultValue: string | undefined | boolean;

  @IsNotEmpty({ message: errorMessages.required })
  mandatory?: boolean | string;
}

export class ExInfoManageTableModel {
  @ValidateNested({ each: true })
  @Type(() => ExInfoModel)
  formData!: ExInfoModel[];
}
