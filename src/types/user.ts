import { IsEmail, MaxLength } from 'class-validator';

import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { errorMessages } from '@/constants/errorMessage';

export class UserModelBase {
  @IsEmail({ ignore_max_length: true }, { message: errorMessages.invalidEmail })
  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(50, { message: errorMessages.maxLength(50) })
  email: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  phoneNumber: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  @IsNotBlank({ message: errorMessages.required })
  name: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  contactNumber: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  companyName: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  partName: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  positionName: string;

  inUse: boolean;
  isLocked: boolean;
}
