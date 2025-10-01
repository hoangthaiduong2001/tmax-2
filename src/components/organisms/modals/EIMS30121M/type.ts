import { RefObject } from 'react';

import { IDialogBaseRef } from '@/types/common';

export interface IMessageVersionInquiryModal {
  resourceId: number;
  messageId: string;
  modalRef: RefObject<IDialogBaseRef>;
  onCloseModal?: () => void;
}
