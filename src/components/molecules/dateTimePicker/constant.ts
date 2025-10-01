import { SxProps } from '@mui/material';
import { DateCalendarSlotsComponentsProps } from '@mui/x-date-pickers';
import { Dayjs } from 'dayjs';

export const DateCalendarSlotProps: DateCalendarSlotsComponentsProps<Dayjs> = {
  calendarHeader: {
    sx: {
      display: 'flex',
      position: 'relative',
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '0 4px',
      height: 28,
      margin: 0,
      '& .MuiPickersCalendarHeader-labelContainer': {
        margin: '0px',
        '& .MuiPickersCalendarHeader-switchViewButton': { display: 'none' },
      },
      '& .MuiPickersArrowSwitcher-root': {
        display: 'flex',
        position: 'absolute',
        left: '0',
        justifyContent: 'space-between',
        width: '100%',
        '& .MuiPickersArrowSwitcher-spacer': { display: 'none' },
      },
    },
    slotProps: {},
  },
  day: {
    disableMargin: true,
  },
};

export const DateCalendarSx: SxProps = {
  width: 224,
  maxHeight: 284,
  gap: 2,
  '& .MuiDateCalendar-viewTransitionContainer .MuiDayCalendar-header > span': {
    height: 32,
  },
  '& .MuiPickersDay-root': {
    width: 32,
    height: 32,
    textAlign: 'center',
    lineHeight: 'unset',
    '&:not(.Mui-selected)': {
      border: 'none',
    },
    '&.MuiPickersDay-today': {
      fontWeight: 'bold',
    },
  },
};
