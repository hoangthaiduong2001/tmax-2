import { RefObject } from 'react';

import { TCommonMessage } from '@/pages/common-message/types';

import { IDialogBaseRef, IPlainObject } from '@/types/common';

export type TTableMappingProps = {
  index?: number;
  value?: number;
  rtl?: boolean;
};

export type TTabLabelProps = {
  title: string;
  isActive?: boolean;
  isCompleted?: boolean;
};

export type TMessageMappingProps<T extends IPlainObject = IPlainObject, R extends IPlainObject = IPlainObject> = {
  handleClose?: () => void;
  handleConfirm?: (data: R) => void;
  levelFieldName?: string;
  modalRef: RefObject<IDialogBaseRef>;
  sourceSystem?: T;
  targetSystem?: T;
  mappingData?: R;
  mappingKey?: string;
};

export type TCommonMessageMapping = Pick<
  TCommonMessage,
  'sequence' | 'level' | 'physicalName' | 'logicalName' | 'fieldType'
> & {
  id: number;
};
