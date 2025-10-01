import { forwardRef, Ref } from 'react';

import { Box, InputAdornment, SxProps, TextField, TextFieldProps, Theme, Typography } from '@mui/material';

import { CommonDataInput, CommonLabelInput, StyledTextField } from './styled';

type CommonTextFieldProps = Omit<TextFieldProps, 'error' | 'helperText' | 'margin'> & {
  label?: string;
  errorMessage?: string;
  width?: string;
  labelWidth?: string;
  padding?: string;
  margin?: string;
  startAdornmentChildren?: React.ReactNode;
  endAdornmentChildren?: React.ReactNode;
  variant?: 'outline' | 'standard' | 'filled';
  labelPosition?: 'inline' | 'top';
  labelStyle?: SxProps<Theme>;
  zIndex?: number;
  renderAsText?: string;
  readOnly?: boolean;
  hiddenLabel?: boolean;
  placeholder?: string;
  maxLength?: number;
};

const CommonTextField = forwardRef(
  (
    {
      label,
      errorMessage,
      width,
      labelWidth,
      padding,
      margin,
      startAdornmentChildren,
      endAdornmentChildren,
      labelPosition = 'inline',
      labelStyle,
      renderAsText,
      readOnly,
      hiddenLabel,
      placeholder,
      variant,
      maxLength = 200,
      ...otherProps
    }: CommonTextFieldProps,
    ref: Ref<HTMLInputElement>
  ) => {
    return (
      <CommonDataInput
        width={width}
        padding={padding}
        margin={margin}
        direction={labelPosition === 'top' ? 'column' : 'row'}
        labelWidth={hiddenLabel || labelPosition === 'top' ? '0px' : labelWidth}
      >
        {label && (
          <CommonLabelInput
            required={!!otherProps.required}
            sx={labelStyle}
            width={labelWidth}
          >
            {label}
          </CommonLabelInput>
        )}
        {!renderAsText ? (
          <Box sx={{ display: 'flex', width: 1 }}>
            <StyledTextField sx={{ width: 1 }}>
              <TextField
                fullWidth
                {...otherProps}
                ref={ref}
                inputProps={{ maxLength }}
                placeholder={placeholder}
                error={!!errorMessage}
                helperText={errorMessage?.trim()}
                InputProps={{
                  startAdornment: startAdornmentChildren ? (
                    <InputAdornment position="start">
                      <>{startAdornmentChildren}</>
                    </InputAdornment>
                  ) : undefined,
                  endAdornment: endAdornmentChildren ? (
                    <InputAdornment position="end">
                      <>{endAdornmentChildren}</>
                    </InputAdornment>
                  ) : undefined,
                  readOnly: readOnly,
                  ...(renderAsText
                    ? {
                        disableUnderline: (renderAsText && variant === 'standard') || undefined,
                      }
                    : {}),
                }}
                variant={variant}
              />
            </StyledTextField>
          </Box>
        ) : (
          <Typography
            variant="base"
            maxWidth="full"
            color={({ palette }) => palette.text.primary}
            padding="4px 0"
            sx={{ wordBreak: 'break-all' }}
          >
            {renderAsText}
          </Typography>
        )}
      </CommonDataInput>
    );
  }
);

export default CommonTextField;
