import { Stack, styled } from '@mui/material';

import { componentSize } from '@/constants/theme';

const HeaderWrapper = styled(Stack)(({ theme }) => ({
  justifyContent: 'space-between',
  padding: '15px 30px',
  position: 'sticky',
  top: 0,
  alignItems: 'center',
  background: theme.palette.common.white,
  ...theme.customShadow['005'],
  height: componentSize.header,
  zIndex: 998,
}));

export { HeaderWrapper };
