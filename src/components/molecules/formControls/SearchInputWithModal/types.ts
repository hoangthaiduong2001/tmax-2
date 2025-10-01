import { ReactNode } from 'react';

import { SxProps } from '@mui/material';

export type TSearchInputWithModal = {
  label?: string;
  required?: boolean;
  errorMessage?: string;
  labelSx?: SxProps;
  controlSx?: SxProps;
  sx?: SxProps;
  value?: string;
  placeholder?: string;
  description?: string;
  readOnly?: boolean;
  showErrorInBottom?: boolean;
  disable?: boolean;
  children?: ReactNode;
  inputSx?: SxProps;
  fullWidth?: boolean;
  isReadonlyInputProps?: boolean;
  isNotUseReadOnlyBackground?: boolean;
  handleSearchIconClick?: (value: string) => void;
  resetValue?: () => void;
  showReset?: boolean;
};
