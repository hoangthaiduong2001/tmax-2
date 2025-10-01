import ClearIcon from '@mui/icons-material/Clear';
import { InputAdornment, TextField, Tooltip, Typography } from '@mui/material';

import { StyledChip } from '@/components/atoms/chips';
import LabelField from '@/components/atoms/label';
import { SearchInputButtonProps } from '@/components/molecules/formControls/SearchInputButton/types';

import { SearchInputIcon } from '@/assets/icons';

import { ControlWrapper, FormControlLabelWrapper } from '@/styled/form';
import theme from '@/theme';

const SearchInputButton = ({
  label,
  required = false,
  errorMessage,
  labelSx,
  controlSx,
  sx,
  value = '',
  placeholder,
  selectedOption,
  handleDelete,
  description,
  showErrorInBottom = false,
  helperIcon,
  disabled,
  handleSearchIconClick,
  ...props
}: SearchInputButtonProps) => {
  return (
    <FormControlLabelWrapper sx={sx}>
      <LabelField
        label={label}
        required={required}
        sx={labelSx}
        helperIcon={helperIcon}
      />
      <Tooltip
        title={errorMessage}
        disableFocusListener
        disableTouchListener
        disableInteractive
        disableHoverListener={showErrorInBottom}
      >
        <ControlWrapper sx={{ ...controlSx }}>
          <TextField
            size="small"
            value={value}
            placeholder={placeholder}
            error={!!errorMessage}
            helperText={showErrorInBottom ? errorMessage : ''}
            hiddenLabel
            disabled={disabled}
            InputProps={{
              startAdornment: (
                <InputAdornment
                  sx={{ cursor: 'pointer' }}
                  position="start"
                  onClick={() => handleSearchIconClick?.(value)}
                  disablePointerEvents={disabled}
                >
                  <SearchInputIcon />
                </InputAdornment>
              ),
              readOnly: true,
            }}
            {...props}
            sx={{
              input: {
                '&.Mui-disabled': {
                  '-webkit-text-fill-color': 'unset',
                  '&::placeholder': {
                    color: theme.palette.text.placeholder,
                    opacity: 1,
                  },
                },
              },
            }}
          />

          {selectedOption?.map((label, index) => (
            <StyledChip
              key={index}
              label={label}
              variant="outlined"
              color="primary"
              clickable
              sx={{ marginLeft: '4px' }}
              onDelete={() => handleDelete?.(label)}
              deleteIcon={<ClearIcon />}
            />
          ))}

          {description && (
            <Typography sx={{ marginLeft: '10px', color: theme.palette.neutralLight[400] }}>{description}</Typography>
          )}
        </ControlWrapper>
      </Tooltip>
    </FormControlLabelWrapper>
  );
};

export default SearchInputButton;
