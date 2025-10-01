import { IsEmail, MaxLength, MinLength, ValidateIf } from 'class-validator';

import { RegisterUserRequestRoleEnum } from '@/apis/generated/data-contracts';
import IsContainKoreanChar from '@/utils/decorators/IsContainKoreanChar';
import IsContainSpecialChar from '@/utils/decorators/IsContainSpecialChar';
import { IsMatchPassword } from '@/utils/decorators/IsMatchPassword';
import IsNotBlank from '@/utils/decorators/IsNotBlank';
import IsValidPassword from '@/utils/decorators/IsValidPassword';

import { BooleanString } from '@/constants/enum';
import { errorMessages } from '@/constants/errorMessage';

export class UserModel {
  @IsContainSpecialChar()
  @MaxLength(50, { message: errorMessages.maxLength(50) })
  @MinLength(4, { message: errorMessages.minLengthError })
  @IsNotBlank({ message: errorMessages.required })
  id: string;

  @IsValidPassword()
  @IsContainKoreanChar()
  @ValidateIf((values) => values.password !== '')
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  password: string;

  @IsMatchPassword()
  @ValidateIf((values) => values.confirmPassword !== '' || values.password !== '')
  confirmPassword: string;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  name: string;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  role: RegisterUserRequestRoleEnum;

  @IsEmail({ ignore_max_length: true }, { message: errorMessages.invalidEmail })
  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(50, { message: errorMessages.maxLength(50) })
  email: string;

  contactNumber: string;
  phoneNumber: string;
  companyName: string;
  partName: string;
  positionName: string;
  inUse: BooleanString;
  isLocked: BooleanString;
}
