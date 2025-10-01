import { CSSProperties, ReactNode } from 'react';

import { ModalSize } from '@/components/organisms/modals/constants';

export type TCloseReason = 'backdropClick' | 'escapeKeyDown';

export interface IModalProps {
  title: string | ReactNode;
  children: string | ReactNode;
  size?: ModalSize;
}

export interface IFormModalProps extends IModalProps {
  disableBackdropClick?: boolean;
  size: ModalSize;
  open?: boolean;
  toggleOpen?: (value: boolean) => void;
  fullHeight?: boolean;
  onClose?: () => void;
  paperStyles?: CSSProperties;
}

export interface IConfirmModalProps extends IModalProps {
  submitLabel?: string;
  cancelLabel?: string;
  hiddenSubmit?: boolean;
  submitColor?: submitColorType;
}

export type CallbackType = () => void;

type submitColorType = 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning';
