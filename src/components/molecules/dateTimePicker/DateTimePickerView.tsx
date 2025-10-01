import { useState } from 'react';

import { Button, Divider, Stack } from '@mui/material';
import dayjs, { Dayjs } from 'dayjs';

import DateTimeCalendar from '@/components/molecules/dateTimePicker/DateTimeCalendar';
import { DateTimePickerViewProps } from '@/components/molecules/dateTimePicker/types';

const DateTimePickerView = ({ value, onClose, onChange, showTime = false }: DateTimePickerViewProps) => {
  const [date, setDate] = useState<Dayjs | null>(value || dayjs());
  return (
    <Stack
      padding="20px"
      gap={1}
      direction="column"
    >
      <DateTimeCalendar
        value={date as Dayjs}
        onChange={setDate}
        showTime={showTime}
      />
      <Divider variant="fullWidth" />
      <Stack
        alignSelf="end"
        paddingTop="14px"
        spacing={3}
      >
        <Button
          onClick={onClose}
          variant="text"
          color="secondary"
        >
          취소
        </Button>
        <Button onClick={() => onChange(date)}>적용</Button>
      </Stack>
    </Stack>
  );
};

export default DateTimePickerView;
