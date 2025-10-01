import { SxProps } from '@mui/material';

import { AutoCompleteOptionType } from '@/components/atoms/autoComplete/types';

import { IOption } from '@/types/common';

export type AutoCompleteProps = {
  options: AutoCompleteOptionType[];
  onValueChange: (value: string) => void;
};

export type SearchInputAutocompleteProps = {
  options: IOption[];
  optionAutoComplete: AutoCompleteOptionType[];
  onChange: (value: { key: string; value: string }) => void;
  label?: string;
  required?: boolean;
  isShowLabel?: boolean;
  placeholder?: string;
  labelSx?: SxProps;
  controlSx?: SxProps;
  selectSx?: SxProps;
  sx?: SxProps;
  maxLength?: number;
  resetForm?: boolean;
};
