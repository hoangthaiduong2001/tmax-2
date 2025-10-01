import { styled, TableCell } from '@mui/material';

import { collapseWidth } from '@/components/organisms/table/shared/constant';

const HeaderCellStyled = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'lastStickyColumn',
})<{ lastStickyColumn?: boolean }>(({ lastStickyColumn, theme }) => ({
  position: 'relative',
  width: '100%',

  '&>div:last-of-type ': {
    position: 'absolute',
    top: 0,
    right: lastStickyColumn ? '-2px' : '-15px',
    height: '100%',
    width: lastStickyColumn ? '5px' : '32px',
    cursor: 'col-resize',
    backgroundColor: lastStickyColumn ? theme.palette.neutralLight['150'] : 'transparent',
    display: 'flex',
    justifyContent: 'center',

    '&:hover > div': {
      width: lastStickyColumn ? '6px' : '3px',
      height: '100%',
      backgroundColor: lastStickyColumn ? theme.palette.neutralLight['300'] : theme.palette.blue['500'],
    },
  },

  '&:last-of-type>div:last-of-type ': {
    justifyContent: 'flex-end',
    right: 0,
  },
}));

const StickyDivider = styled('div')(({ theme }) => ({
  position: 'absolute',
  right: '-2px',
  top: 0,
  height: '32px',
  width: '5px',
  backgroundColor: theme.palette.neutralLight[150],
  zIndex: 110,
}));

const StyledCellContainer = styled('div')<{ padding?: string; level?: number }>(({ padding, level = 0 }) => {
  const marginLeft = level ? 10 + level * collapseWidth : level * collapseWidth;
  return {
    marginLeft: marginLeft + 'px',
  };
});

const StyledTreeCollapse = styled('div')<{ isHasChild: boolean; level: number; isShowChild: boolean }>(
  ({ isHasChild, theme, level, isShowChild }) => ({
    display: 'flex',
    alignItems: 'center',
    width: collapseWidth + 'px',
    backgroundColor: isHasChild ? 'transparent' : theme.palette.neutralLight[200],
    height: '100%',
    left: 10 + level * collapseWidth + 'px',
    position: 'absolute',
    top: 0,
    zIndex: 10000,
    justifyContent: 'center',
    transform: isShowChild ? undefined : 'rotate(270deg)',
  })
);

const StyledTreeDivider = styled('div')<{ level: number }>(({ theme, level }) => ({
  display: 'flex',
  alignItems: 'center',
  width: '1px',
  backgroundColor: theme.palette.neutralLight[200],
  height: '100%',
  left: 10 + collapseWidth / 2 + level * collapseWidth + 'px',
  position: 'absolute',
  top: 0,
}));

export { HeaderCellStyled, StickyDivider, StyledCellContainer, StyledTreeCollapse, StyledTreeDivider };
