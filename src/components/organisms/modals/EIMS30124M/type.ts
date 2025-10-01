import { RefObject } from 'react';

import { IDialogBaseRef } from '@/types/common';

export type TDeployDetailModalProps = {
  modalRef: RefObject<IDialogBaseRef>;
  resourceId: number;
};
