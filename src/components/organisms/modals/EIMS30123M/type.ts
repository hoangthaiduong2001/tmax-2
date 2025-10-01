import { RefObject } from 'react';

import { CommonCodePropertyDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef } from '@/types/common';

export interface ISearchCommonCodeProps {
  onSubmit: (data: CommonCodePropertyDto) => void;
  modalRef: RefObject<IDialogBaseRef>;
  code: string;
}
