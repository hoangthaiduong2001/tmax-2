import { InputLabel, styled } from '@mui/material';

import theme from '@/theme';

const CommonDataInput = styled('div')(
  ({
    width,
    padding,
    margin,
    direction,
  }: {
    width?: string;
    padding?: string;
    margin?: string;
    labelWidth?: string;
    direction?: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  }) => ({
    display: 'flex',
    flexDirection: direction,
    width: width || '100%',
    padding: padding || '0px',
    margin: margin || '20px 0px',
  })
);

const CommonLabelInput = styled(InputLabel)<{ width?: string }>(({ width, theme }) => ({
  ...theme.typography.base,
  flexShrink: 0,
  width: width || '150px',
  padding: '4px 0px',
  whiteSpace: 'break-spaces',
  '&.Mui-required': {
    '& .MuiFormLabel-asterisk': {
      paddingRight: 4,
    },
  },
}));

const StyledTextField = styled('div')({
  '& .MuiOutlinedInput-root': {
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.primary.main[500],
    },
  },
});

export { CommonDataInput, CommonLabelInput, StyledTextField };
