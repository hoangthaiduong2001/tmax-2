import { OutlinedInput, Select, styled, TableCell } from '@mui/material';

import { collapseWidth } from '@/components/organisms/table/shared/constant';

const StyledSelect = styled(Select, { shouldForwardProp: (prop) => prop !== 'isCapitalize' })<{
  error?: boolean;
  isCapitalize?: boolean;
}>(({ error, theme, isCapitalize }) => ({
  width: '100%',
  backgroundColor: theme.palette.neutralLight[0],
  '& .MuiOutlinedInput-notchedOutline': {
    borderRadius: '4px',
    borderWidth: '1px',
    borderColor: error ? theme.palette.red[500] : theme.palette.neutralLight[200],
  },

  ...(isCapitalize
    ? {
        '& .MuiInputBase-input': {
          textTransform: 'lowercase !important',

          '&::first-letter': {
            'text-transform': 'uppercase',
          },
        },
      }
    : {}),
}));

const StickyDivider = styled('div')(({ theme }) => ({
  position: 'absolute',
  right: '-1px',
  top: 0,
  height: '100%',
  width: '5px',
  backgroundColor: theme.palette.neutralLight[150],
  zIndex: 110,
}));

const StyledOutlinedInput = styled(OutlinedInput)<{ error?: boolean }>(({ error, theme }) => ({
  borderRadius: '4px !important',
  backgroundColor: theme.palette.neutralLight[0],
  width: '100%',
  borderTopLeftRadius: 0,
  borderBottomLeftRadius: 0,

  '& .MuiOutlinedInput-notchedOutline': {
    borderWidth: '1px',
    borderColor: error ? theme.palette.red[50] : theme.palette.neutralLight[200],
  },
}));

const HeaderCellStyled = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'lastStickyColumn',
})<{ lastStickyColumn?: boolean }>(({ lastStickyColumn, theme }) => ({
  position: 'relative',
  width: '100%',

  '&>div:last-of-type ': {
    position: 'absolute',
    top: 0,
    right: lastStickyColumn ? '-1px' : '2px',
    height: '100%',
    width: lastStickyColumn ? '5px' : '2px',
    cursor: 'col-resize',
    backgroundColor: lastStickyColumn ? theme.palette.neutralLight['150'] : 'transparent',

    '&:hover': {
      backgroundColor: lastStickyColumn ? theme.palette.neutralLight['300'] : theme.palette.blue['500'],
    },
  },
}));

const StyledTreeCollapse = styled('div')<{ isHasChild: boolean; level: number; isShowChild: boolean }>(
  ({ isHasChild, theme, level, isShowChild }) => ({
    display: 'flex',
    alignItems: 'center',
    width: collapseWidth + 'px',
    backgroundColor: isHasChild ? 'transparent' : theme.palette.neutralLight[200],
    height: '100%',
    right: (level - 1) * collapseWidth + collapseWidth / 2 + 'px',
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
  right: level * collapseWidth + 'px',
  position: 'absolute',
  top: 0,
}));

const StyledCollapse = styled('p')({
  width: collapseWidth + 'px',
  height: '14px',
  textAlign: 'center',
  fontSize: '16px',
  userSelect: 'none',
  zIndex: 150,
});

const StyledExpandView = styled('div')<{ maxLevel: number }>(({ maxLevel }) => ({
  width: (maxLevel + 1) * collapseWidth + collapseWidth + 'px',
  height: '100%',
}));

const StyledCellBody = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'isSticky' && prop !== 'isCollapseColumn' && prop !== 'customBodyCellStyles',
})<{
  customBodyCellStyles?: React.CSSProperties;
}>(({ customBodyCellStyles }) => ({
  padding: '8px !important',
  ...customBodyCellStyles,
}));

export {
  HeaderCellStyled,
  StickyDivider,
  StyledCellBody,
  StyledCollapse,
  StyledExpandView,
  StyledOutlinedInput,
  StyledSelect,
  StyledTreeCollapse,
  StyledTreeDivider,
};
