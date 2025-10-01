import { useMemo } from 'react';

import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  SelectProps,
  Typography,
} from '@mui/material';

import CmDropDownStyled from '@/components/atoms/dropdown/CmDropdown.style';

import { DropdownType } from '@/types/common';

type CmDropdownProps = Omit<
  SelectProps,
  'fullWidth' | 'value' | 'error' | 'margin' | 'multiple' | 'type' | 'helperText'
> & {
  data: DropdownType[];
  label?: string;
  width?: string;
  labelWidth?: string;
  isFilledIcon?: boolean;
  isDisable?: boolean;
  isMultiple?: boolean;
  type?: 'inside' | 'outside' | 'noneLabel';
  isHorizontal?: boolean;
  value?: string[] | string;
  isError?: boolean;
  errorMessage?: string;
  onChange: (event: SelectChangeEvent<unknown>) => void;
  showPlaceholderOption?: boolean;
  alwayShowPlaceholder?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [prop: string]: any;
};

const CmDropdown = (props: CmDropdownProps) => {
  const {
    data,
    label,
    labelWidth,
    isFilledIcon = false,
    isDisable = false,
    type = 'outside',
    isHorizontal = false,
    isMultiple = false,
    isError = false,
    errorMessage,
    customStyle = {},
    placeholder,
    showPlaceholderOption = false,
    alwayShowPlaceholder = false,
    value,
    ...otherProps
  } = props;

  const selectedValue = useMemo(() => {
    if (placeholder && alwayShowPlaceholder) return '';
    return value || '';
  }, [value, placeholder, alwayShowPlaceholder]);

  return (
    <CmDropDownStyled styles={customStyle}>
      {type === 'outside' && (
        <InputLabel sx={{ width: labelWidth, marginBottom: `${isError && errorMessage && '28px'}` }}>
          {label}
        </InputLabel>
      )}
      <FormControl
        sx={{ flex: '1' }}
        error={isError}
      >
        {type === 'inside' && <InputLabel>{label}</InputLabel>}
        <Select
          label={type === 'inside' ? label : undefined}
          IconComponent={isFilledIcon ? ArrowDropDownIcon : undefined}
          multiple={isMultiple}
          disabled={isDisable}
          {...otherProps}
          value={selectedValue}
          displayEmpty
          renderValue={
            selectedValue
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
          {data?.map((item, idx) => {
            if (item.label && item.value !== '' && !item.isHidden) {
              return (
                <MenuItem
                  key={item.value.toString() + idx}
                  value={item.value || ''}
                  sx={{ display: isHorizontal ? 'inline' : 'block', padding: isHorizontal ? '0' : '' }}
                >
                  {item.label}
                </MenuItem>
              );
            }
          })}
        </Select>
        {isError && errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
      </FormControl>
    </CmDropDownStyled>
  );
};

export default CmDropdown;
