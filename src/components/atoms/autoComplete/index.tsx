import { useState } from 'react';

import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

import { AutoCompleteOptionType, AutoCompleteProps } from '@/components/atoms/autoComplete/types';

const filter = createFilterOptions<AutoCompleteOptionType>();

const AutoCompleteComponent = ({ options, onValueChange }: AutoCompleteProps) => {
  const [value, setValue] = useState<AutoCompleteOptionType | null>();

  const handleValueChange = (newValue: AutoCompleteOptionType | null) => {
    setValue(newValue);
    onValueChange(newValue?.value || '');
  };

  return (
    <Autocomplete
      value={value}
      onChange={(_, newValue) => {
        if (typeof newValue === 'string') {
          handleValueChange({
            title: newValue,
            value: newValue,
          });
        } else {
          handleValueChange(newValue);
        }
      }}
      filterOptions={(options, params) => {
        const filtered = filter(options, params);
        return filtered;
      }}
      selectOnFocus
      clearOnBlur
      handleHomeEndKeys
      options={options}
      getOptionLabel={(option) => (option as AutoCompleteOptionType).title}
      renderOption={(props, option) => <li {...props}>{option.title}</li>}
      freeSolo
      renderInput={(params) => {
        return (
          <TextField
            {...params}
            InputProps={{ ...params.InputProps, ...{ slotProps: { root: { style: { height: 30, padding: 0 } } } } }}
          />
        );
      }}
    />
  );
};

export default AutoCompleteComponent;
