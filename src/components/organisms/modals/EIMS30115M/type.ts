import { RefObject } from 'react';

import { ValidationResponseDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef } from '@/types/common';

export type TErrorDetailProps = {
  handleClose?: () => void;
  modalRef: RefObject<IDialogBaseRef>;
  data?: ValidationResponseDto;
  currentTab?: number;
};

export type TDetailProps = {
  code: string;
  args: string;
  description: string;
  fieldName: string;
  rowIndex: string;
};
