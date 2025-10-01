import CheckBoxField from '@/components/atoms/checkBox';
import LabelField from '@/components/atoms/label';
import { TCheckBoxControlLabelProps } from '@/components/molecules/formControls/CheckboxControlLabel/types';

import { FormControlLabelWrapper } from '@/styled/form';

const CheckboxControlLabel = <TValue extends string | number = string>({
  label,
  options,
  required,
  errorMessage,
  labelSx,
  controlSx,
  sx,
  name,
  onChange,
  values = [],
}: TCheckBoxControlLabelProps<TValue>) => {
  return (
    <FormControlLabelWrapper sx={sx}>
      <LabelField
        label={label}
        required={required}
        sx={labelSx}
      />
      <CheckBoxField<TValue>
        name={name}
        options={options}
        errorMessage={errorMessage}
        sx={controlSx}
        onChange={onChange}
        values={values}
      />
    </FormControlLabelWrapper>
  );
};

export default CheckboxControlLabel;
