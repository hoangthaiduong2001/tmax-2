import { styled } from '@mui/material';

import theme from '@/theme';

const CmDropDownStyled = styled('div')(({ styles }: { styles: { [style: string]: string } }) => ({
  display: 'flex',
  alignItems: 'center',
  '& .css-f63iqe-MuiFormLabel-root-MuiInputLabel-root': {
    transform: 'translate(10px, 4px) scale(1)',
  },
  '& .MuiOutlinedInput-root': {
    padding: '0 8px',
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.primary.main[500],
    },
  },
  ...styles,
}));

export default CmDropDownStyled;
