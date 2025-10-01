import { RefObject } from 'react';

import { IDialogBaseRef, IPlainObject } from '@/types/common';

export type SearchMetaDataType = {
  keyword: string;
  searchOption: string;
};

export interface IPropsSearchMetaDataModal {
  modalRef: RefObject<IDialogBaseRef>;
  handleSetSelectedRow: (value: IPlainObject[]) => void;
}
