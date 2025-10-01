import { useState } from 'react';

import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { Dayjs } from 'dayjs';

import DateTimeCalendar from '@/components/molecules/dateTimePicker/DateTimeCalendar';
import { DateTimeRangePickerViewProps } from '@/components/molecules/dateTimePicker/types';

import theme from '@/theme';

const DateTimeRangePickerView = ({
  startDate,
  endDate,
  onClose,
  onChange,
  showTime = false,
}: DateTimeRangePickerViewProps) => {
  const [start, setStart] = useState<Dayjs | null>(startDate);
  const [end, setEnd] = useState<Dayjs | null>(endDate);

  const isSameDate = start?.isSame(end, 'date');

  return (
    <Stack
      padding="20px"
      gap={1}
      direction="column"
    >
      <Stack gap="20px">
        <Box>
          <Typography
            variant="menuTitle"
            color={theme.palette.text.secondary}
          >
            From
          </Typography>
          <DateTimeCalendar
            value={start as Dayjs}
            onChange={setStart}
            maxDate={end as Dayjs}
            maxTime={isSameDate ? (end as Dayjs) : undefined}
            showTime={showTime}
          />
        </Box>
        <Box>
          <Typography
            variant="menuTitle"
            color={theme.palette.text.secondary}
          >
            To
          </Typography>
          <DateTimeCalendar
            value={end as Dayjs}
            onChange={setEnd}
            minDate={start as Dayjs}
            minTime={isSameDate ? (start as Dayjs) : undefined}
            showTime={showTime}
          />
        </Box>
      </Stack>

      <Divider variant="fullWidth" />
      <Stack
        alignSelf="end"
        paddingTop="14px"
        gap={3}
      >
        <Button
          onClick={onClose}
          variant="text"
          color="secondary"
        >
          취소
        </Button>
        <Button onClick={() => onChange(start, end)}>적용</Button>
      </Stack>
    </Stack>
  );
};

export default DateTimeRangePickerView;
