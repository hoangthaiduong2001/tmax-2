import { IsEmail, IsNotEmpty } from 'class-validator';

import { RegisterUserRequestRoleEnum } from '@/apis/generated/data-contracts';

export class CreateUserModel {
  @IsNotEmpty()
  id: string;

  @IsNotEmpty()
  password: string;

  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  phoneNumber: string;

  @IsNotEmpty()
  contactNumber: string;

  role: RegisterUserRequestRoleEnum;
}
