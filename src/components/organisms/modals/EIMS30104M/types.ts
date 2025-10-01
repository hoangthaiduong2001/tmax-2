import { MessageInfoDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef } from '@/types/common';

export type TFilterSearchType = {
  interfaceType?: string;
  select?: string;
  field?: string;
};

export type TFilterProps = {
  isOpen: boolean;
  handleSearch: (value: TFilterSearchType) => void;
};

export type TPropsHeaderCommonMessageModal = {
  modalRef: React.RefObject<IDialogBaseRef>;
  onSubmit: (data: MessageInfoDto) => void;
};
