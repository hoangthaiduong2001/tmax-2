import { Paper, Stack, styled } from '@mui/material';

export const TabContentContainer = styled(Paper)(({ theme }) => ({
  marginTop: theme.spacing(5),
  '.mainTab': {
    borderRadius: '4px',
    '.MuiTabs-scroller': {
      overflowX: 'hidden',
      '.MuiButtonBase-root': {
        background: theme.palette.grey[50],
      },
      '.Mui-selected': {
        background: theme.palette.neutralLight[0],
      },
    },
  },
}));

export const CheckMetaDataWrapper = styled(Stack)(() => ({
  '.MuiButtonBase-root': {
    padding: '4px 9px',
  },
  '.MuiIconButton-root': {
    padding: '4px 8px',
    borderRadius: '4px',
    height: '100%',
    svg: {
      fontSize: '18px',
      path: {
        fill: '#000',
      },
    },
  },
}));
