import { FormControlLabel, Radio, RadioGroup, styled, SxProps } from '@mui/material';

import { IOption } from '@/types/common';

const RadioGroupWrapper = styled(RadioGroup)({
  padding: '5px 8px',
  flexGrow: 1,
  minWidth: 0,
});

type RadioGroupFieldProps<TValue extends string | number> = {
  options: IOption<TValue>[];
  errorMessage?: string;
  sx?: SxProps;
  value: string | number;
  onChange: (value: TValue) => void;
};

const RadioGroupField = <TValue extends string | number = string>({
  options,
  sx,
  value,
  onChange,
}: RadioGroupFieldProps<TValue>) => {
  return (
    <RadioGroupWrapper
      row
      sx={sx}
      value={value}
      onChange={(e) => {
        onChange((e.target as HTMLInputElement).value as TValue);
      }}
    >
      {options.map((option) => (
        <FormControlLabel
          key={option.value}
          value={option.value}
          control={<Radio />}
          label={option.label}
          disabled={option.disabled}
          sx={{
            marginLeft: 0,
            alignItems: 'center',
          }}
        />
      ))}
    </RadioGroupWrapper>
  );
};

export default RadioGroupField;
