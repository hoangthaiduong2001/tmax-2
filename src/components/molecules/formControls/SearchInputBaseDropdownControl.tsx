import { ChangeEvent } from 'react';

import { MenuItem, OutlinedInput, Select, SelectChangeEvent, Stack, styled, SxProps } from '@mui/material';

import LabelField from '@/components/atoms/label';

import { dropdownSize } from '@/constants/theme';
import { IOption } from '@/types/common';

const ControlWrapper = styled(Stack)({
  padding: '5px 8px',
  gap: '4px',
  minWidth: 0,
  flexGrow: 1,
});

type SearchInputBaseDropdownControlProps = {
  options: IOption[];
  condition: { key: string; value: string };
  onChange: (value: { key: string; value: string }) => void;
  label?: string;
  required?: boolean;
  isShowLabel?: boolean;
  placeholder?: string;
  labelSx?: SxProps;
  controlSx?: SxProps;
  selectSx?: SxProps;
  sx?: SxProps;
};

const SearchInputBaseDropdownControl = ({
  options,
  condition,
  onChange,
  label,
  required,
  isShowLabel = true,
  placeholder = 'Placeholder',
  labelSx,
  controlSx,
  selectSx,
  sx,
}: SearchInputBaseDropdownControlProps) => {
  const handleSelectFieldName = (e: SelectChangeEvent) => {
    const fieldName = e.target.value;
    onChange({ key: fieldName, value: condition.value });
  };

  const handleSearchTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const textValue = e.target.value;
    onChange({ key: condition.key, value: textValue });
  };

  return (
    <Stack sx={{ minHeight: '40px', alignContent: 'stretch', ...sx }}>
      {isShowLabel && (
        <LabelField
          label={label || ''}
          required={required}
          sx={labelSx}
        />
      )}
      <ControlWrapper sx={controlSx}>
        <Select
          value={condition.key}
          onChange={handleSelectFieldName}
          size="small"
          sx={{ width: dropdownSize.medium, ...selectSx }}
        >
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
        <OutlinedInput
          sx={{
            flexGrow: 1,
          }}
          type="text"
          size="small"
          onChange={handleSearchTextChange}
          value={condition.value}
          placeholder={placeholder}
        />
      </ControlWrapper>
    </Stack>
  );
};

export default SearchInputBaseDropdownControl;
