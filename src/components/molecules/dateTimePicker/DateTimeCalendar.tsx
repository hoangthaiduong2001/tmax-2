import { Box } from '@mui/material';
import { DateCalendar, TimePicker } from '@mui/x-date-pickers';

import { DateCalendarSlotProps, DateCalendarSx } from '@/components/molecules/dateTimePicker/constant';
import { DateTimeCalendarProps } from '@/components/molecules/dateTimePicker/types';

const DateTimeCalendar = ({
  value,
  onChange,
  maxDate,
  minDate,
  minTime,
  maxTime,
  showTime = false,
}: DateTimeCalendarProps) => {
  return (
    <Box>
      <DateCalendar
        value={value}
        onChange={onChange}
        maxDate={maxDate}
        minDate={minDate}
        slotProps={DateCalendarSlotProps}
        sx={DateCalendarSx}
      />
      {showTime && (
        <TimePicker
          value={value}
          onChange={onChange}
          maxTime={maxTime}
          minTime={minTime}
          ampm={false}
          views={['hours', 'minutes', 'seconds']}
          format="HH:mm:ss"
          slotProps={{
            textField: {
              fullWidth: true,
            },
            actionBar: {
              actions: [],
            },
          }}
          sx={{
            marginBottom: '16px',
          }}
        />
      )}
    </Box>
  );
};

export default DateTimeCalendar;
