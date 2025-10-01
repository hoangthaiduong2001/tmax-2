import { IsNotEmpty, Matches } from 'class-validator';

import IsNotBlank from '@/utils/decorators/IsNotBlank';
import IsNotHasValue from '@/utils/decorators/IsNotHasValue';
import IsOnlyNumber from '@/utils/decorators/IsOnlyNumber';

export class NodeModel {
  @IsNotBlank({ message: 'Please, Insert Physical Name' })
  physicalName: string;

  @IsNotBlank({ message: 'Please, Insert Logical Name' })
  logicalName: string;

  @IsNotHasValue(['include', 'group', 'string'], { message: 'Please, Enter a type' })
  type: string;

  @IsOnlyNumber({ message: 'Only Number Allowed' })
  @IsNotEmpty({ message: 'Please, Insert a Length' })
  length: number;

  @IsOnlyNumber({ message: 'Only Number Allowed' })
  @IsNotEmpty({ message: 'Please, Insert a Decimal' })
  decimal: number;

  @IsNotEmpty({ message: 'Please, Insert a Default' })
  default: string;

  @IsNotBlank({ message: 'Please, Insert a Repetition Type' })
  @IsNotHasValue(['not', 'variable'], { message: 'Please, Enter a Repetition Type' })
  repeatType: string;

  @IsNotBlank({ message: 'Please, Insert a Number Of Iterations' })
  repeatTimes: string;

  @Matches(/^[YN]$/, { message: 'Please, Enter Y or N value for Masking' })
  masking: string;

  @Matches(/^[YN]$/, { message: 'Please, Enter Y or N value for Field Encryption' })
  fieldEncrypt: string;

  @Matches(/^[YN]$/, { message: 'Please, Enter Y or N value for Meta Check' })
  metaCheck: string;
}
