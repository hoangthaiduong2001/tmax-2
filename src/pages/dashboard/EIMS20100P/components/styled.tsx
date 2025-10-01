import { LinearProgress, Paper, Stack, styled } from '@mui/material';

export const InterfaceStatisticsCardWrapper = styled(Paper)(({ theme }) => ({
  borderRadius: 4,
  display: 'flex',
  flexDirection: 'column',
  border: `1px solid ${theme.palette.border['01']}`,
  padding: '12px 16px 16px',
}));

export const LinearProgressWrapper = styled(LinearProgress)(({ theme }) => ({
  margin: '16px 0px',
  height: '12px',
  borderRadius: '6px',
  '.MuiLinearProgress-barColorPrimary': {
    backgroundColor: theme.palette.blue[500],
  },
  '.MuiLinearProgress-colorPrimary': {
    backgroundColor: theme.palette.neutralLight[300],
  },
  '.MuiLinearProgress-dashed': {
    animation: 'none',
    backgroundColor: theme.palette.red[500],
    backgroundImage: 'none',
  },
}));

export const DetailStackWrapper = styled(Stack)(() => ({
  flexDirection: 'column',
  textAlign: 'justify',
  alignItems: 'center',
  flex: 1,
  gap: 8,
}));

export const LabelStack = styled(Stack)(() => ({
  width: '100%',
  textAlign: 'justify',
  cursor: 'pointer',
  '&:before': {
    content: '"●"',
    paddingRight: '4px',
  },
}));
