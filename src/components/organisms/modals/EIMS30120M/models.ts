import { MaxLength } from 'class-validator';

import { UpdateUserRequestRoleEnum } from '@/apis/generated/data-contracts';
import IsContainKoreanChar from '@/utils/decorators/IsContainKoreanChar';
import { IsMatchPassword } from '@/utils/decorators/IsMatchPassword';
import IsNotBlank from '@/utils/decorators/IsNotBlank';
import IsValidPassword from '@/utils/decorators/IsValidPassword';

import { errorMessages } from '@/constants/errorMessage';
import { UserModelBase } from '@/types/user';

export class UserModelUpdate extends UserModelBase {
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  @IsNotBlank({ message: errorMessages.required })
  role: UpdateUserRequestRoleEnum;
}

export class PasswordModel {
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  @IsNotBlank({ message: errorMessages.required })
  currentPassword: string;

  @IsValidPassword()
  @IsContainKoreanChar()
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  @IsNotBlank({ message: errorMessages.required })
  password: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  @IsMatchPassword()
  @IsNotBlank({ message: errorMessages.required })
  confirmPassword: string;

  phoneNumber?: string;
  id?: string;
  name?: string;
}
