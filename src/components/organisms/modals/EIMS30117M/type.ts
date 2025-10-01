import { RefObject } from 'react';

import { DeployApprovalDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef } from '@/types/common';

export type ApprovalInquiryProps = {
  resourceId?: number;
  modalRef: RefObject<IDialogBaseRef>;
};

export type ApprovalItemProps = {
  index: number;
  item: DeployApprovalDto;
};
