import { MenuItem, Select, SelectChangeEvent, SxProps, Tooltip, Typography } from '@mui/material';

import LabelField from '@/components/atoms/label';

import { ControlWrapper, FormControlLabelWrapper } from '@/styled/form';
import { IOption } from '@/types/common';

type SelectControlLabelProps = {
  options: IOption[];
  label: string;
  required?: boolean;
  errorMessage?: string;
  labelSx?: SxProps;
  controlSx?: SxProps;
  sx?: SxProps;
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  selectSx?: SxProps;
  disabled?: boolean;
  showPlaceholderOption?: boolean;
  fullWidth?: boolean;
  isUseLabelWithDefault?: boolean;
};

const SelectControlLabel = ({
  label,
  required,
  options,
  errorMessage,
  labelSx,
  controlSx,
  sx,
  value,
  onChange,
  selectSx,
  placeholder,
  showPlaceholderOption = false,
  fullWidth = false,
  disabled,
  isUseLabelWithDefault,
}: SelectControlLabelProps) => {
  const handleChange = (e: SelectChangeEvent) => {
    const value = e.target.value;
    onChange(value);
  };

  return (
    <FormControlLabelWrapper
      sx={sx}
      useWidthDefault={isUseLabelWithDefault}
    >
      <LabelField
        label={label}
        required={required}
        sx={labelSx}
      />
      <ControlWrapper sx={{ ...controlSx }}>
        <Tooltip
          title={errorMessage}
          disableFocusListener
          disableTouchListener
          disableInteractive
        >
          <Select
            value={value}
            onChange={handleChange}
            size="small"
            fullWidth
            sx={{ width: '100%', ...selectSx }}
            error={!!errorMessage}
            disabled={disabled}
            displayEmpty
            renderValue={
              value
                ? undefined
                : () => (
                    <Typography
                      variant="body1"
                      color={({ palette }) => palette.text.placeholder}
                    >
                      {placeholder}
                    </Typography>
                  )
            }
          >
            {placeholder && (
              <MenuItem
                value={''}
                sx={{ display: !showPlaceholderOption ? 'none' : undefined }}
                disabled
              >
                {placeholder}
              </MenuItem>
            )}
            {options.map((item, index) => {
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
        </Tooltip>
      </ControlWrapper>
    </FormControlLabelWrapper>
  );
};

export default SelectControlLabel;
