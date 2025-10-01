import { RefObject } from 'react';

import { UserNotificationDto } from '@/apis/generated/data-contracts';

import { IDialogBaseRef } from '@/types/common';

export type TNotificationCard = UserNotificationDto & {
  closeModal?: () => void;
};

export type TNotificationHistoryModalProps = {
  handleCancel?: () => void;
  modalRef: RefObject<IDialogBaseRef>;
};

export type TNotification = {
  title: string;
  date: string;
  content: string;
};
