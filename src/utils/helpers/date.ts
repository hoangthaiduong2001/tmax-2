import dayjs, { Dayjs } from 'dayjs';

import { DateTimeFormat } from '@/components/molecules/dateTimePicker/types';

export const convertToFullDateTime = (input: string | number | Date): string => {
  if (!input) {
    return '';
  }

  const dateTime = dayjs(input);
  const formattedDateTime = dateTime.format('YYYY-MM-DD HH:mm');
  return formattedDateTime;
};

export const convertToFullDate = (input: string | number | Dayjs): string => {
  const dateTime = dayjs(input);
  const formattedDate = dateTime.format(DateTimeFormat.Date);
  return formattedDate;
};

export const convertDateWithFormat = (input: string, format: string) => {
  if (!input) {
    return '';
  }

  const dateTime = dayjs(input);
  const formattedDate = dateTime.format(format);
  return formattedDate;
};

export const trimDateTime = (input: string | number | Date, format = 'YYYYMMDDHHmmss'): string => {
  return dayjs(input).format(format) || '';
};

export const formatSearchDateTime = (value = '') => {
  return value.replace(/-/g, '').replace(/ /g, '').replace(/:/g, '') || '';
};

export const convertToDateTimeRequest = (input: string | number | Dayjs, isFromDate: boolean): string => {
  const dateTime = dayjs(input);
  const formattedDate = isFromDate ? dateTime.startOf('day') : dateTime.endOf('day');

  return formattedDate.format('YYYY-MM-DDTHH:mm:ss');
};
