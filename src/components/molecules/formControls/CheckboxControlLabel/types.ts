import { SxProps } from '@mui/material';

import { IOption } from '@/types/common';

export type TCheckBoxControlLabelProps<TValue extends string | number> = {
  options: IOption<TValue>[];
  label: string;
  required?: boolean;
  errorMessage?: string;
  labelSx?: SxProps;
  controlSx?: SxProps;
  sx?: SxProps;
  name: string;
  onChange: (value: TValue[]) => void;
  values: TValue[];
};
