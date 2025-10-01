import { UserDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef } from '@/types/common';

export type TUserInfoModalProps = {
  modalRef: React.RefObject<IDialogBaseRef>;
  onSubmit?: (data: UserDto) => void;
};
