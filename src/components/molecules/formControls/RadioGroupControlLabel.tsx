import { SxProps } from '@mui/material';

import LabelField from '@/components/atoms/label';
import RadioGroupField from '@/components/atoms/radioGroup';

import { FormControlLabelWrapper } from '@/styled/form';
import { IOption } from '@/types/common';

type RadioGroupControlLabelProps<TValue extends string | number> = {
  options: IOption<TValue>[];
  label: string;
  required?: boolean;
  errorMessage?: string;
  labelSx?: SxProps;
  controlSx?: SxProps;
  sx?: SxProps;
  value: string | number;
  onChange: (value: TValue) => void;
};

const RadioGroupControlLabel = <TValue extends string | number = string>({
  label,
  options,
  required,
  errorMessage,
  labelSx,
  controlSx,
  sx,
  value,
  onChange,
}: RadioGroupControlLabelProps<TValue>) => {
  return (
    <FormControlLabelWrapper sx={sx}>
      <LabelField
        label={label}
        required={required}
        sx={labelSx}
      />
      <RadioGroupField<TValue>
        options={options}
        errorMessage={errorMessage}
        sx={controlSx}
        value={value}
        onChange={onChange}
      />
    </FormControlLabelWrapper>
  );
};

export default RadioGroupControlLabel;
