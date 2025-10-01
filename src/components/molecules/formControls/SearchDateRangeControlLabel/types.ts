import { SelectChangeEvent, SxProps } from '@mui/material';
import { Dayjs } from 'dayjs';

import { DateRangeType, IOption } from '@/types/common';

export type SearchDateRangeControlProps = {
  value: { startDate: string | number | null | Dayjs; endDate: string | number | null | Dayjs };
  onChange: (value: DateRangeType) => void;
  selectValue?: string;
  options?: IOption[];
  onSelectChange?: (value: SelectChangeEvent) => void;
  label: string;
  required?: boolean;
  labelSx?: SxProps;
  controlSx?: SxProps;
  sx?: SxProps;
  monthDurations?: number[];
};
