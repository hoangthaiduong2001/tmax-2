import { RefObject } from 'react';

import { DeployApprovalDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef } from '@/types/common';

export type ApprovalInquiryAuthorizationProps = {
  interfaceResourceId?: number;
  modalRef: RefObject<IDialogBaseRef>;
  onRejectSuccess: () => void;
  onApprovalSuccess: () => void;
};

export type ApprovalItemProps = {
  index: number;
  item: DeployApprovalDto;
};
