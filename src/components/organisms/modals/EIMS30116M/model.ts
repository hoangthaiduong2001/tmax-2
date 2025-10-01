import { MaxLength } from 'class-validator';

import { errorMessages } from '@/constants/errorMessage';

class ApprovalInquiryAuthorizationFormModel {
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  content: string;
}

export default ApprovalInquiryAuthorizationFormModel;
