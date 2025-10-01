import { MaxLength } from 'class-validator';

import { errorMessages } from '@/constants/errorMessage';

export class CommonHeaderMessageInquiryModel {
  select: string;

  @MaxLength(50, { message: errorMessages.maxLength(50) })
  field: string;
}
