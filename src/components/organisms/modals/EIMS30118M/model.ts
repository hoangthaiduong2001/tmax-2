import { MaxLength } from 'class-validator';

import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { errorMessages } from '@/constants/errorMessage';

class ApprovalInquiryRejectedFormModel {
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  @IsNotBlank({ message: errorMessages.required })
  title: string;

  @MaxLength(100, { message: errorMessages.maxLength(100) })
  @IsNotBlank({ message: errorMessages.required })
  content: string;
}

export default ApprovalInquiryRejectedFormModel;
