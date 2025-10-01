import React from 'react';

import { DateRange } from '@mui/icons-material';
import { IconButton, Popover, TextField } from '@mui/material';
import dayjs, { Dayjs } from 'dayjs';
import utc from 'dayjs/plugin/utc';

import DateTimeRangePickerView from '@/components/molecules/dateTimePicker/DateTimeRangePickerView';
import { DateTimeFormat, DateTimePickerRangeFieldProps } from '@/components/molecules/dateTimePicker/types';

dayjs.extend(utc);

const DateTimeRangePickerField = ({
  startDate,
  endDate,
  onChange,
  showTime = false,
  sx,
  fullWidth = false,
  errorMessages,
}: DateTimePickerRangeFieldProps) => {
  const format = showTime ? DateTimeFormat.DateTime : DateTimeFormat.Date;

  const [anchorEl, setAnchorEl] = React.useState<HTMLDivElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <>
      <TextField
        value={startDate && endDate ? `${startDate.format(format)}  ~  ${endDate.format(format)}` : ''}
        InputProps={{
          endAdornment: (
            <IconButton size="small">
              <DateRange />
            </IconButton>
          ),
          readOnly: true,
        }}
        onClick={handleClick}
        placeholder={format + ' ~ ' + format}
        fullWidth={fullWidth}
        sx={{ minWidth: 220, ...sx }}
        error={!!errorMessages}
        helperText={errorMessages}
      />
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <DateTimeRangePickerView
          startDate={startDate as Dayjs}
          endDate={endDate as Dayjs}
          onClose={handleClose}
          onChange={(newStartValue, newEndValue) => {
            onChange(newStartValue, newEndValue);
            handleClose();
          }}
          showTime={showTime}
        />
      </Popover>
    </>
  );
};

export default DateTimeRangePickerField;
