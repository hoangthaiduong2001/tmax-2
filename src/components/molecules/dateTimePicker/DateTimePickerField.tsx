import React from 'react';

import { DateRange } from '@mui/icons-material';
import { IconButton, Popover, TextField } from '@mui/material';
import { Dayjs } from 'dayjs';

import DateTimePickerView from '@/components/molecules/dateTimePicker/DateTimePickerView';
import { DateTimeFormat, DateTimePickerFieldProps } from '@/components/molecules/dateTimePicker/types';

const DateTimePickerField = ({
  showTime = false,
  onChange,
  value,
  sx,
  fullWidth = false,
  errorMessages,
}: DateTimePickerFieldProps) => {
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
        value={value?.format(format)}
        InputProps={{
          endAdornment: (
            <IconButton size="small">
              <DateRange />
            </IconButton>
          ),
          readOnly: true,
        }}
        onClick={handleClick}
        placeholder={format}
        fullWidth={fullWidth}
        sx={sx}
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
        <DateTimePickerView
          value={value as Dayjs}
          onClose={handleClose}
          onChange={(newValue) => {
            onChange(newValue);
            handleClose();
          }}
          showTime={showTime}
        />
      </Popover>
    </>
  );
};

export default DateTimePickerField;
