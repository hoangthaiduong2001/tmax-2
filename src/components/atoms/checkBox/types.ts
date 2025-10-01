import { SxProps } from '@mui/material';

import { IOption } from '@/types/common';

export type TCheckBoxFieldProps<TValue extends string | number> = {
  options: IOption<TValue>[];
  errorMessage?: string;
  sx?: SxProps;
  onChange: (value: TValue[]) => void;
  name: string;
  values: TValue[];
};
