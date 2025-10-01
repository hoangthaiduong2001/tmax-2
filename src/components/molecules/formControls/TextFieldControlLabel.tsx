import { ChangeEvent, ReactNode } from 'react';

import { Stack, SxProps, TextField, TextFieldProps, Tooltip } from '@mui/material';

import LabelField from '@/components/atoms/label';

import { ControlWrapper, FormControlLabelWrapper } from '@/styled/form';

type TextFieldControlLabelProps = Omit<
  TextFieldProps,
  'error' | 'label' | 'helperText' | 'width' | 'margin' | 'variant' | 'zIndex'
> & {
  label?: string | JSX.Element;
  required?: boolean;
  errorMessage?: string;
  labelSx?: SxProps;
  controlSx?: SxProps;
  sx?: SxProps;
  value: string | number;
  onChange?: (value: string | number) => void;
  placeholder?: string;
  type?: string;
  helperIcon?: React.ReactNode;
  showErrorUnderField?: boolean;
  children?: ReactNode;
  maxLength?: number;
  fullWidth?: boolean;
};

const TextFieldControlLabel = ({
  label,
  required,
  errorMessage,
  labelSx,
  controlSx,
  sx,
  value,
  onChange,
  placeholder,
  helperIcon,
  showErrorUnderField = false,
  children,
  fullWidth = false,
  maxLength = 100,
  ...props
}: TextFieldControlLabelProps) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onChange?.(value);
  };

  return (
    <FormControlLabelWrapper sx={sx}>
      {label && (
        <LabelField
          label={label}
          required={required}
          sx={labelSx}
          helperIcon={helperIcon}
        />
      )}
      <Stack
        flexDirection="column"
        width="100%"
      >
        <Tooltip
          title={errorMessage}
          disableFocusListener
          disableTouchListener
          disableInteractive
          disableHoverListener={showErrorUnderField}
        >
          <ControlWrapper
            sx={{
              width: '100%',
              ...controlSx,
              gap: 2,
            }}
          >
            <TextField
              size="small"
              onChange={handleChange}
              value={value}
              placeholder={placeholder}
              sx={{ width: '100%' }}
              error={!!errorMessage}
              helperText={showErrorUnderField ? errorMessage : ''}
              hiddenLabel
              fullWidth={fullWidth}
              inputProps={{ maxLength }}
              {...props}
            />
          </ControlWrapper>
        </Tooltip>
        {children && <ControlWrapper>{children}</ControlWrapper>}
      </Stack>
    </FormControlLabelWrapper>
  );
};

export default TextFieldControlLabel;
