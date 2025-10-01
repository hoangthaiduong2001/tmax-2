import { RefObject } from 'react';

import { DeployApprovalDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef } from '@/types/common';

export type ApprovalInquiryRejectedProps = {
  interfaceResourceId?: number;
  modalRef: RefObject<IDialogBaseRef>;
  onReAssignSuccess: () => void;
};

export type ApprovalItemProps = {
  index: number;
  item: DeployApprovalDto;
};
