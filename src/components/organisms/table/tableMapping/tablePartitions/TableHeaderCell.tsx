import { memo, useCallback, useEffect, useRef } from 'react';

import { InfoOutlined } from '@mui/icons-material';
import { Stack, TableSortLabel, Tooltip } from '@mui/material';

import { HeaderLabel } from '@/components/organisms/table/shared/styled';
import { HeaderCellStyled } from '@/components/organisms/table/tableMapping/tablePartitions/styled';

import { IPlainObject } from '@/types/common';
import { ISortInfo } from '@/types/tableReducer';
import { ITableViewColumnOption } from '@/types/tableView';

interface ITableHeaderCellProps<TRowDataType extends IPlainObject> {
  sortInfo?: ISortInfo;
  column: ITableViewColumnOption<TRowDataType>;
  onSortClick: ({ field }: { field: string }) => void;
  onChangeWidth?: (width: number, index: number, isFirstTime?: boolean) => void;
  index: number;
  lastStickyColumn?: number;
}

const EXPAND_WIDTH = {
  TOTAL: 70,
  SORT: 28,
  HELPER: 22,
};

const TableHeaderCell = <TRowDataType extends IPlainObject>({
  sortInfo,
  column,
  onSortClick,
  onChangeWidth,
  index,
  lastStickyColumn,
}: ITableHeaderCellProps<TRowDataType>) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const columnRef = useRef<any>();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const headerRef = useRef<any>();

  const viewMinWidth =
    EXPAND_WIDTH.TOTAL -
    (column.sortable ? 0 : EXPAND_WIDTH.SORT) -
    (column.headerHelperMessage ? 0 : EXPAND_WIDTH.HELPER);

  const handleClick = useCallback(() => {
    onSortClick({ field: column.field });
  }, [onSortClick, column]);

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
    onChangeWidth?.(column?.width || columnRef.current?.clientWidth + viewMinWidth, index, true);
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
      <TableSortLabel
        active={column.sortable && sortInfo?.field === column.field}
        direction={sortInfo?.field === column.field ? sortInfo.direction : 'asc'}
        onClick={handleClick}
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
        disabled={!column.sortable}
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
      </TableSortLabel>
      <div onMouseDownCapture={onClickResizeColumn}>
        <div />
      </div>
    </HeaderCellStyled>
  );
};

export default memo(TableHeaderCell) as typeof TableHeaderCell;
