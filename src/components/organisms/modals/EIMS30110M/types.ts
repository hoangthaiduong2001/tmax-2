import { RefObject } from 'react';

import { MaxLength } from 'class-validator';

import IsNotBlank from '@/utils/decorators/IsNotBlank';

import { errorMessages } from '@/constants/errorMessage';
import { IDialogBaseRef } from '@/types/common';

export interface IApprovalManageModal {
  interfaceResourceId: number;
  modalRef: RefObject<IDialogBaseRef>;
  onApprovalSuccess?: () => void;
}

export class ApprovalManageModel {
  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  title: string;

  @IsNotBlank({ message: errorMessages.required })
  @MaxLength(100, { message: errorMessages.maxLength(100) })
  detail: string;

  selectedFile?: string | File | null;
}

export interface IApprovalOptions {
  label: string;
  value: string;
  resourceId: number;
  isHidden: boolean;
}
