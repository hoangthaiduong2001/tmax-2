import { styled, TableCell, TableContainer, TableRow } from '@mui/material';

import { CustomOrderWidth, OrderWidth, SelectBoxWidth } from '@/components/organisms/table/shared/constant';

import theme from '@/theme';

const HeaderLabel = styled('div')({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
});

const StyledTableRow = styled(TableRow, {
  shouldForwardProp: (prop) =>
    prop !== 'isSelected' && prop !== 'isError' && prop !== 'isShow' && prop !== 'isShowCursor',
})<{ isSelected?: boolean; disable?: boolean; isError?: boolean; isShow?: boolean; isShowCursor?: boolean }>(
  ({ isSelected = false, disable, isError, theme, isShow = true, isShowCursor = false }) => ({
    ...(!isShow ? { display: 'none' } : {}),

    cursor: isShowCursor ? 'pointer' : 'default',

    '& td': {
      '&.relativeCell': { position: 'relative' },

      '& .cellState': {
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        zIndex: -1,
        backgroundColor: isSelected ? theme.palette.blue[50] : isError ? theme.palette.red[50] : 'transparent',
      },
      '&.stickyCell': {
        '& .cellState': {
          backgroundColor: 'white',
          '& > div': {
            position: 'absolute',
            width: '100%',
            height: '100%',
            top: 0,
            left: 0,
            zIndex: -1,
            backgroundColor: isSelected ? theme.palette.blue[50] : isError ? theme.palette.red[50] : 'transparent',
          },
        },
      },
    },

    '&:hover': {
      '& td': {
        '& .cellState': {
          backgroundColor: isSelected ? theme.palette.blue[50] : !isError && theme.palette.neutralLight[25],
        },
        '&.stickyCell': {
          '& .cellState': {
            backgroundColor: 'white',
            '& > div': {
              backgroundColor: isSelected ? theme.palette.blue[50] : !isError && theme.palette.neutralLight[25],
            },
          },
        },
      },
    },

    '& >*': disable
      ? {
          color: theme.palette.neutralLight[300],
          borderColor: theme.palette.neutralLight[200],
        }
      : {},
  })
);

const StyledTableContainer = styled(TableContainer)<{ width?: number }>(({ width }) => ({
  width: width ? width + 'px' : '100%',
}));

const StyledTableLoaderWrapper = styled('div')(() => ({
  width: '100%',
  minHeight: '100px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  position: 'sticky',
  left: 0,
  zIndex: 101,
  backgroundColor: theme.palette.neutralLight['0'],

  '&>div': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
}));

const StyledShowOrderCell = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'hasSelectRows',
})<{ hasSelectRows?: boolean }>(({ hasSelectRows }) => ({
  position: 'sticky',
  left: hasSelectRows ? SelectBoxWidth : 0,
  zIndex: 101,
  backgroundColor: theme.palette.neutralLight['0'],
}));

const StyledCheckBoxWrapper = styled('div')(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledTableCellCheckBox = styled('th')(() => ({
  width: SelectBoxWidth + 'px',
  position: 'sticky',
  left: 0,
  backgroundColor: 'white',
  zIndex: 101,
}));

const TableBodyCellWrapper = styled('div')<{ paddingLeft?: string }>(({ paddingLeft }) => ({
  width: '100%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  flexDirection: 'row',
  alignItems: 'center',
  paddingLeft: paddingLeft,
  display: 'block',
  whiteSpace: 'nowrap',
  position: 'relative',
}));

const StyledTableCellShowOrder = styled(TableCell, {
  shouldForwardProp: (prop) => prop !== 'hasSelectRows' && prop !== 'orderColumnTitle',
})<{ hasSelectRows?: boolean; orderColumnTitle?: string }>(({ hasSelectRows, orderColumnTitle, theme }) => ({
  width: !!orderColumnTitle && orderColumnTitle !== 'No' ? `${CustomOrderWidth}px` : `${OrderWidth}px`,
  position: 'sticky',
  ...(hasSelectRows
    ? {
        left: SelectBoxWidth,
      }
    : { left: 0 }),
  backgroundColor: 'white',
  zIndex: 101,
}));

export {
  HeaderLabel,
  StyledCheckBoxWrapper,
  StyledShowOrderCell,
  StyledTableCell,
  StyledTableCellCheckBox,
  StyledTableCellShowOrder,
  StyledTableContainer,
  StyledTableLoaderWrapper,
  StyledTableRow,
  TableBodyCellWrapper,
};
