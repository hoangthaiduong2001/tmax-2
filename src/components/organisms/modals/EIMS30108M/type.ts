import { RefObject } from 'react';

import { GetInterfaceDefinitionByResourceIdDataDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef, IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

export type TMessageReviewProps = {
  handleClose?: () => void;
  modalRef: RefObject<IDialogBaseRef>;
  messageData: GetInterfaceDefinitionByResourceIdDataDto;
};

export type TMessageTableProps<T extends IPlainObject> = {
  columnOptions?: ITableViewColumnOption<T>[];
  title?: string;
  tableName: string;
  data?: T[];
  maxWidth?: string;
};
