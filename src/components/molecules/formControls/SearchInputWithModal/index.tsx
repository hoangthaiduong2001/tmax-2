import RefreshIcon from '@mui/icons-material/Refresh';
import { InputAdornment, Stack, TextField, Tooltip, Typography } from '@mui/material';

import LabelField from '@/components/atoms/label';
import { TSearchInputWithModal } from '@/components/molecules/formControls/SearchInputWithModal/types';

import { SearchInputIcon } from '@/assets/icons';

import { ControlWrapper, FormControlLabelWrapper } from '@/styled/form';
import theme from '@/theme';

const SearchInputWithModal = ({
  label = '',
  required = false,
  errorMessage,
  labelSx,
  controlSx,
  sx,
  value = '',
  placeholder,
  description,
  showErrorInBottom = false,
  handleSearchIconClick,
  children,
  disable = false,
  fullWidth = false,
  inputSx,
  isReadonlyInputProps = true,
  isNotUseReadOnlyBackground = false,
  resetValue,
  showReset = false,
  ...props
}: TSearchInputWithModal) => {
  return (
    <FormControlLabelWrapper sx={sx}>
      {label && (
        <LabelField
          label={label}
          required={required}
          sx={labelSx}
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
          disableHoverListener={showErrorInBottom}
        >
          <ControlWrapper
            sx={{
              ...controlSx,
              gap: 2,
            }}
          >
            <TextField
              size="small"
              value={value}
              placeholder={placeholder}
              error={!!errorMessage}
              helperText={showErrorInBottom ? errorMessage : ''}
              hiddenLabel
              InputProps={{
                endAdornment: showReset ? (
                  <InputAdornment
                    sx={{ cursor: 'pointer', marginRight: 0 }}
                    position="start"
                    onClick={() => resetValue?.()}
                    disablePointerEvents={disable}
                  >
                    <RefreshIcon fontSize="small" />
                  </InputAdornment>
                ) : undefined,
                startAdornment: (
                  <InputAdornment
                    sx={{ cursor: 'pointer' }}
                    position="start"
                    onClick={() => handleSearchIconClick?.(value)}
                    disablePointerEvents={disable}
                  >
                    <SearchInputIcon />
                  </InputAdornment>
                ),
                readOnly: isReadonlyInputProps,
              }}
              sx={{
                '& .MuiInputBase-input': {
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                },
                ...inputSx,

                ...(isNotUseReadOnlyBackground
                  ? {
                      '& .MuiOutlinedInput-root.Mui-readOnly:not(.Mui-disabled)': {
                        backgroundColor: 'white',
                      },
                    }
                  : {}),
              }}
              fullWidth={fullWidth}
              {...props}
            />
            {description && (
              <Typography sx={{ marginLeft: 4, marginTop: 2, color: theme.palette.neutralLight[400] }}>
                {description}
              </Typography>
            )}
          </ControlWrapper>
        </Tooltip>
        {children && <ControlWrapper>{children}</ControlWrapper>}
      </Stack>
    </FormControlLabelWrapper>
  );
};

export default SearchInputWithModal;
