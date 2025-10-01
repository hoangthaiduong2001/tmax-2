import { RefObject } from 'react';

import { IDialogBaseRef } from '@/types/common';

export interface IInterfaceInquiryModal {
  interfaceResourceId: number;
  interfaceId?: string;
  onClose?: () => void;
  modalRef: RefObject<IDialogBaseRef>;
}
