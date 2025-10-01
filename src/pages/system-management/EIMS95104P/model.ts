import { IsNotEmpty, MaxLength, ValidateIf } from 'class-validator';

import { InterfaceIdFieldStringIndexTypeEnum, InterfaceIdFieldTypeEnum } from '@/apis/generated/data-contracts';
import { IsInRangeNumber } from '@/utils/decorators/IsInRangeNumber';
import { IsIntegerValue } from '@/utils/decorators/IsIntegerValue';
import { IsValidDelimiter } from '@/utils/decorators/IsValidDelimiter';

import { errorMessages } from '@/constants/errorMessage';

export class CreateInterfaceIdModel {
  interfaceType: string;

  @IsValidDelimiter()
  @IsNotEmpty({ message: errorMessages.required })
  delimiter: string;
}

export class InterfaceIdRuleSettingModel {
  level?: string;

  @IsNotEmpty({ message: errorMessages.required })
  type?: string | InterfaceIdFieldTypeEnum;

  @IsNotEmpty({ message: errorMessages.required })
  @MaxLength(99, { message: errorMessages.maxLength(99) })
  code?: string;

  @ValidateIf((value) => value.type === InterfaceIdFieldTypeEnum.FIXED_LENGTH)
  @IsInRangeNumber(0, 99)
  @IsIntegerValue()
  @IsNotEmpty({ message: errorMessages.required })
  digit?: string;

  @ValidateIf((value) => value.type === InterfaceIdFieldTypeEnum.FIXED_LENGTH)
  @IsNotEmpty({ message: errorMessages.required })
  stringIndexType?: string | InterfaceIdFieldStringIndexTypeEnum;

  @ValidateIf((value) => value.type === InterfaceIdFieldTypeEnum.FIXED_LENGTH)
  @MaxLength(1, { message: errorMessages.maxLength(1) })
  @IsNotEmpty({ message: errorMessages.required })
  emptyValue?: string;
}
