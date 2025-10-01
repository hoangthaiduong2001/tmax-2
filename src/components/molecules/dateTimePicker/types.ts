import { SxProps } from '@mui/system';
import { Dayjs } from 'dayjs';

export interface IDateTimePickerFieldProps {
  sx?: SxProps;
  fullWidth?: boolean;
  showTime?: boolean;
  errorMessages?: string;
}

export interface DateTimePickerFieldProps extends IDateTimePickerFieldProps {
  value: Dayjs | null;
  onChange: (date: Dayjs | null) => void;
}

export interface DateTimePickerRangeFieldProps extends IDateTimePickerFieldProps {
  startDate: Dayjs | null;
  endDate: Dayjs | null;
  onChange: (startDate: Dayjs | null, endDate: Dayjs | null) => void;
}

export enum DateTimeFormat {
  Date = 'YYYY-MM-DD',
  DateTime = 'YYYY-MM-DD HH:mm:ss',
}

export type DateTimePickerViewProps = {
  value: Dayjs;
  onClose: () => void;
  onChange: (value: Dayjs | null) => void;
  showTime?: boolean;
};

export type DateTimeRangePickerViewProps = {
  startDate: Dayjs | null;
  endDate: Dayjs | null;
  onClose: () => void;
  onChange: (startDateValue: Dayjs | null, endDateValue: Dayjs | null) => void;
  showTime?: boolean;
};

export interface DateTimeCalendarProps {
  value: Dayjs | null;
  onChange: (value: Dayjs | null) => void;
  showTime?: boolean;
  maxDate?: Dayjs;
  minDate?: Dayjs;
  maxTime?: Dayjs;
  minTime?: Dayjs;
}
