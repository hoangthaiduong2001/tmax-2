import { RefObject } from 'react';

import { IDialogBaseRef } from '@/types/common';

export interface ISearchSystemCodeModal {
  onSubmit: (data: ISearchSystemCode) => void;
  modalRef: RefObject<IDialogBaseRef>;
}

export type ISearchSystemCode = {
  code: string;
  codeName: string;
  fullName: string;
  resourceId: string;
  name?: string;
};
