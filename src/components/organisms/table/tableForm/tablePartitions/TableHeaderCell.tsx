import { memo, useEffect, useRef } from 'react';

import { InfoOutlined } from '@mui/icons-material';
import { Box, Stack, Tooltip } from '@mui/material';

import OverflowTip from '@/components/organisms/table/shared/components/OverflowTip';
import { HeaderLabel } from '@/components/organisms/table/shared/styled';
import { HeaderCellStyled } from '@/components/organisms/table/tableForm/tablePartitions/styled';

import { IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';

interface ITableHeaderCellProps<TRowDataType extends IPlainObject> {
  column: TTableFormColumn<TRowDataType>;
  onChangeWidth?: (width: number, index: number, isFirstTime?: boolean) => void;
  index: number;
  lastStickyColumn?: number;
  onChangeInitWidth: (index: number, width: number) => void;
}
const EXPAND_WIDTH = {
  TOTAL: 42,
  HELPER: 22,
};

const TableHeaderCell = <TRowDataType extends IPlainObject>({
  column,
  onChangeWidth,
  index,
  onChangeInitWidth,
  lastStickyColumn,
}: ITableHeaderCellProps<TRowDataType>) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const columnRef = useRef<any>();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const headerRef = useRef<any>();

  const viewMinWidth = EXPAND_WIDTH.TOTAL - (column.headerHelperMessage ? 0 : EXPAND_WIDTH.HELPER);

  const setCursorDocument = (isResizing: boolean) => {
    document.body.style.cursor = isResizing ? 'col-resize' : 'auto';
  };

  const handleOnMouseMove = (e: MouseEvent) => {
    const newWidth = e.clientX - (columnRef.current?.getBoundingClientRect?.()?.left || 0);

    if (newWidth >= (headerRef?.current?.clientWidth || 0) + viewMinWidth) {
      columnRef.current.style.width = newWidth + 'px';
      onChangeWidth?.(newWidth, index, false);
    }
  };

  const handleOnMouseUp = () => {
    setCursorDocument(false);
    document.onmousemove = null;
    document.onmouseup = null;
  };

  const onClickResizeColumn = () => {
    setCursorDocument(true);
    document.onmousemove = handleOnMouseMove;
    document.onmouseup = handleOnMouseUp;
  };

  useEffect(() => {
    onChangeInitWidth(index, column?.width || columnRef.current?.clientWidth + viewMinWidth);
  }, []);

  return (
    <HeaderCellStyled
      id={`colum-key-${column.field}`}
      ref={columnRef}
      style={{
        width: column?.width ?? 'auto',
        minWidth: (headerRef?.current?.clientWidth || 0) + viewMinWidth + 'px !important',
        ...(column.isSticky
          ? {
              position: 'sticky',
              backgroundColor: 'white',
              zIndex: 200,
            }
          : {}),
      }}
      lastStickyColumn={lastStickyColumn === index}
    >
      <OverflowTip hiddenTooltip={column.hiddenTooltip}>
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Stack
            direction={'row'}
            alignItems={'center'}
            gap={'4px'}
          >
            <HeaderLabel ref={headerRef}>{column.label}</HeaderLabel>

            {!!column.headerHelperMessage && (
              <Tooltip title={column.headerHelperMessage}>
                <InfoOutlined fontSize="small" />
              </Tooltip>
            )}
          </Stack>
        </Box>
      </OverflowTip>
      <div onMouseDownCapture={onClickResizeColumn}>
        <div />
      </div>
    </HeaderCellStyled>
  );
};

export default memo(TableHeaderCell) as typeof TableHeaderCell;
