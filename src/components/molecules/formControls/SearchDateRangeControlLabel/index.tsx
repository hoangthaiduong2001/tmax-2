import { useMemo } from 'react';

import { MenuItem, Select, Stack, styled } from '@mui/material';
import dayjs, { Dayjs } from 'dayjs';

import { StyledChip } from '@/components/atoms/chips';
import LabelField from '@/components/atoms/label';
import { DateTimeRangePickerField } from '@/components/molecules/dateTimePicker';
import { SearchDateRangeControlProps } from '@/components/molecules/formControls/SearchDateRangeControlLabel/types';

import { convertToFullDate } from '@/utils/helpers/date';

import { dropdownSize } from '@/constants/theme';

const ControlWrapper = styled(Stack)({
  padding: '5px 8px',
  gap: '4px',
  minWidth: 0,
  flexGrow: 1,
});

const SearchDateRangeControl = ({
  value,
  onChange,
  selectValue,
  options,
  onSelectChange,
  label,
  required,
  labelSx,
  controlSx,
  sx,
  monthDurations = [1, 3, 6, -1],
}: SearchDateRangeControlProps) => {
  const onChangeMonthDuration = (monthDuration: number) => {
    if (value.endDate) {
      onChange({
        endDate: value.endDate as string,
        startDate:
          monthDuration === -1
            ? convertToFullDate('1900-01-01')
            : convertToFullDate(dayjs(value.endDate).subtract(monthDuration, 'month')),
      });
    }
  };

  const duration = useMemo(() => {
    const { startDate, endDate } = value;
    if (convertToFullDate(dayjs(startDate)) === '1900-01-01') {
      return -1;
    }
    const monthDuration = dayjs(endDate).diff(startDate, 'month');
    if (monthDuration > 0 && monthDurations.includes(monthDuration)) {
      if (dayjs(endDate).subtract(monthDuration, 'month').isSame(startDate, 'dates')) {
        return monthDuration;
      }
    }
    return 0;
  }, [value]);

  return (
    <Stack sx={{ minHeight: '40px', alignContent: 'stretch', ...sx }}>
      <LabelField
        label={label}
        required={required}
        sx={labelSx}
      />
      <ControlWrapper sx={{ width: '100%', alignItems: 'center', ...controlSx }}>
        {options && (
          <Select
            value={selectValue}
            onChange={onSelectChange}
            size="small"
            sx={{ width: dropdownSize.medium }}
          >
            {options?.map((item, index) => {
              return (
                <MenuItem
                  key={index}
                  value={item.value}
                >
                  {item.label}
                </MenuItem>
              );
            })}
          </Select>
        )}

        <DateTimeRangePickerField
          startDate={dayjs(value?.startDate)}
          endDate={dayjs(value?.endDate)}
          onChange={(startDate, endDate) => {
            onChange?.({
              startDate: startDate as Dayjs,
              endDate: endDate as Dayjs,
            });
          }}
        />
        {monthDurations.map((monthDuration, index) => (
          <StyledChip
            key={index}
            label={monthDuration === -1 ? '전체' : `${monthDuration}개월`}
            variant="outlined"
            color="primary"
            clickable
            onClick={() => onChangeMonthDuration(monthDuration)}
            isActivated={monthDuration === duration}
          />
        ))}
      </ControlWrapper>
    </Stack>
  );
};

export default SearchDateRangeControl;
