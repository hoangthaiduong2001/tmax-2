import { ReactNode } from 'react';

import { SxProps } from '@mui/material';
import { Theme } from '@mui/material/styles/createTheme';

export type SearchInputButtonProps = {
  label: string;
  required?: boolean;
  errorMessage?: string;
  labelSx?: SxProps;
  controlSx?: SxProps<Theme>;
  sx?: SxProps;
  value: string;
  placeholder?: string;
  readOnly?: boolean;
  showErrorInBottom?: boolean;
  selectedOption?: string[];
  handleDelete?: (value: string) => void;
  description?: string;
  helperIcon?: ReactNode;
  disabled?: boolean;
  handleSearchIconClick?: (value: string) => void;
};
