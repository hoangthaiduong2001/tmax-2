import { MaxLength } from 'class-validator';

import { errorMessages } from '@/constants/errorMessage';

export class TemplateManagementModel {
  cond: string;

  @MaxLength(50, { message: errorMessages.maxLength(50) })
  condVal: string;
}
