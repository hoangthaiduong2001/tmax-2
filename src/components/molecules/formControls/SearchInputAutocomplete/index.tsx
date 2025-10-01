import { ChangeEvent, useEffect, useState } from 'react';

import { MenuItem, OutlinedInput, Select, SelectChangeEvent, Stack, styled } from '@mui/material';

import AutoComplete from '@/components/atoms/autoComplete';
import LabelField from '@/components/atoms/label';
import { SearchInputAutocompleteProps } from '@/components/molecules/formControls/SearchInputAutocomplete/types';

import { allDropdownOptions } from '@/constants/common';
import layoutTheme from '@/theme/layout';

const ControlWrapper = styled(Stack)({
  padding: '5px 8px',
  gap: layoutTheme?.spacing?.[2],
  minWidth: 0,
  flexGrow: 1,
  display: 'grid',
  gridTemplateColumns: '1fr 2fr',
});

const SearchInputAutocomplete = ({
  options,
  onChange,
  label,
  required,
  isShowLabel = true,
  placeholder = 'Placeholder',
  labelSx,
  optionAutoComplete,
  controlSx,
  selectSx,
  sx,
  resetForm,
  maxLength = 200,
}: SearchInputAutocompleteProps) => {
  const [searchValue, setSearchValue] = useState<string>('');

  const [searchKey, setSearchKey] = useState(allDropdownOptions.value);

  const handleAutoCompleteValueChange = (value: string) => {
    setSearchValue(value);
    onChange({ key: searchKey, value: value });
  };

  const handleSelectFieldName = (e: SelectChangeEvent) => {
    const fieldName = e.target.value;
    onChange({ key: fieldName, value: searchValue });
    setSearchKey(fieldName);
  };

  const handleSearchTextChange = (e: ChangeEvent<HTMLInputElement>) => {
    const textValue = e.target.value;
    onChange({ key: searchKey, value: textValue });
    setSearchValue(textValue);
  };

  useEffect(() => {
    onChange({ key: searchKey, value: '' });
    setSearchValue('');
  }, [searchKey]);

  useEffect(() => {
    setSearchValue('');
    setSearchKey(allDropdownOptions.value);
  }, [resetForm]);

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
          value={searchKey}
          onChange={handleSelectFieldName}
          size="small"
          sx={{ ...selectSx }}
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
        {searchKey !== 'user' ? (
          <OutlinedInput
            sx={{
              flexGrow: 1,
            }}
            type="text"
            size="small"
            inputProps={{ maxLength }}
            onChange={handleSearchTextChange}
            value={searchValue}
            placeholder={placeholder}
          />
        ) : (
          <AutoComplete
            options={optionAutoComplete}
            onValueChange={handleAutoCompleteValueChange}
          />
        )}
      </ControlWrapper>
    </Stack>
  );
};

export default SearchInputAutocomplete;
