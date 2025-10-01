import { RefObject } from 'react';

import { ExcelConvertDataDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef } from '@/types/common';

export interface IUploadFileExcelProps {
  onSubmit: (data: ExcelConvertDataDto) => void;
  modalRef: RefObject<IDialogBaseRef>;
}
