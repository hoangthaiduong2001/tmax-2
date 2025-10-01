import { useEffect } from 'react';

import { InfoOutlined } from '@mui/icons-material';
import { Checkbox, FormControlLabel, Stack, Tooltip } from '@mui/material';

import { CheckBoxWrapper } from '@/components/atoms/checkBox/styled';
import { TCheckBoxFieldProps } from '@/components/atoms/checkBox/types';

import { getObjectValuesByKey } from '@/utils/helpers/format';

const CheckBoxField = <TValue extends string | number = string>({
  options,
  sx,
  onChange,
  values = [],
}: TCheckBoxFieldProps<TValue>) => {
  const handleSelect = (checkedValue: TValue) => {
    let newValues: TValue[] = [...values];
    if (checkedValue === 'all') {
      newValues = values.length !== options.length ? (getObjectValuesByKey(options, 'value') as TValue[]) : [];
    } else if (newValues.includes(checkedValue)) {
      if (values.length === options.length) {
        newValues.shift();
      }
      newValues = newValues.filter((value) => value !== checkedValue);
    } else {
      newValues.push(checkedValue);
    }
    onChange(newValues);
  };

  useEffect(() => {
    if (values.length === options.length - 1 && !values.includes('all' as TValue)) {
      handleSelect('all' as TValue);
    }
  }, [values.length]);

  return (
    <CheckBoxWrapper
      row
      sx={{ gap: '18px', ...sx }}
    >
      {options.map((option) => (
        <Stack
          alignItems="center"
          key={option.value}
          gap={3}
        >
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={
              <Checkbox
                checked={values.includes(option.value)}
                onChange={() => handleSelect(option.value)}
              />
            }
            label={option.label}
            sx={{
              marginLeft: 0,
              marginRight: 0,
              alignItems: 'center',
              display: 'flex',
              gap: 3,
            }}
          />

          {!!option.description && (
            <Tooltip
              title={option.description}
              placement="bottom-start"
            >
              <InfoOutlined sx={{ alignSelf: 'center', fontSize: '14px' }} />
            </Tooltip>
          )}
        </Stack>
      ))}
    </CheckBoxWrapper>
  );
};

export default CheckBoxField;
