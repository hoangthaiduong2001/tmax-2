import React from 'react';

import { SxProps } from '@mui/material';

import LabelField from '@/components/atoms/label';

import { ControlWrapper, FormControlLabelWrapper } from '@/styled/form';

type TextFieldControlLabelProps = {
  label: string;
  required?: boolean;
  errorMessage?: string;
  labelSx?: SxProps;
  sx?: SxProps;
  content: React.ReactNode;
};

const blankStringFormats = ['string', 'number'];

const GridItem = ({ label, required, labelSx, sx, content }: TextFieldControlLabelProps) => {
  return (
    <FormControlLabelWrapper
      sx={{
        wordBreak: 'break-all',
        ...sx,
      }}
    >
      <LabelField
        label={label}
        required={required}
        sx={labelSx}
      />
      {blankStringFormats.includes(typeof content) ? (
        <ControlWrapper sx={{ width: '100%' }}>{content}</ControlWrapper>
      ) : (
        <>{content}</>
      )}
    </FormControlLabelWrapper>
  );
};

export default GridItem;
