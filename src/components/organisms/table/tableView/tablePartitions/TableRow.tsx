import { TableCell } from '@mui/material';

import BodyCheckBoxCell from '@/components/organisms/table/shared/components/BodyCheckBoxCell';
import OverflowTip from '@/components/organisms/table/shared/components/OverflowTip';
import { StyledShowOrderCell, StyledTableRow } from '@/components/organisms/table/shared/styled';
import {
  StickyDivider,
  StyledCellContainer,
  StyledTreeCollapse,
  StyledTreeDivider,
} from '@/components/organisms/table/tableView/tablePartitions/styled';

import { ArrowDownIcon } from '@/assets/icons';

import { IPlainObject } from '@/types/common';
import { ITableViewColumnOption } from '@/types/tableView';

type TableRowProps<TRowDataType extends IPlainObject> = {
  hasSelectRows?: boolean;
  rowIndex: number;
  columnOptions: ITableViewColumnOption<TRowDataType>[];
  rowData: TRowDataType;
  isSelected?: boolean;
  handleClickRow: (event: React.MouseEvent, row: TRowDataType) => void;
  onClickCheckRow: ({ row, checked }: { row?: TRowDataType; checked: boolean }) => void;
  hiddenTooltip?: boolean;
  lastStickyColumnIndex?: number;
  showOrderNumber?: boolean;
  tableName: string;
  useClickedToSelect: boolean;
  isShowChild?: boolean;
  isHasChild?: boolean;
  isHasParent?: boolean;
  onChangeIsShowChild: (index: number, open: boolean) => void;
  levelFieldName?: string;
  isShow: boolean;
  rootLevel?: number;
  isShowCursor?: boolean;
  sequence: string;
};

const TableBodyRow = <TRowDataType extends IPlainObject>({
  hasSelectRows,
  rowIndex,
  columnOptions,
  rowData,
  isSelected = false,
  handleClickRow,
  onClickCheckRow,
  hiddenTooltip,
  lastStickyColumnIndex,
  showOrderNumber,
  tableName,
  useClickedToSelect,
  isShowChild = false,
  isHasChild = false,
  isHasParent = false,
  onChangeIsShowChild,
  levelFieldName = '',
  isShow,
  rootLevel,
  isShowCursor,
  sequence = '-',
}: TableRowProps<TRowDataType>) => {
  const formValue: IPlainObject = {};

  Object.keys(rowData).map((item: string) => {
    formValue[item] = rowData[item];
  });

  return (
    <StyledTableRow
      key={`table-body-contents-${rowIndex}`}
      selected={false}
      isSelected={useClickedToSelect || isSelected}
      onClick={(e) => handleClickRow(e, rowData)}
      isShow={isShow}
      isShowCursor={isShowCursor}
    >
      {hasSelectRows && (
        <BodyCheckBoxCell<TRowDataType>
          key={'table-body-contents-selection'}
          row={rowData}
          checked={isSelected}
          onChange={onClickCheckRow}
          rowIndex={rowIndex}
        />
      )}

      {showOrderNumber && (
        <StyledShowOrderCell hasSelectRows={hasSelectRows}>
          <div className="cellState" />
          <OverflowTip>{sequence}</OverflowTip>
        </StyledShowOrderCell>
      )}

      {columnOptions?.map((column, columnIdx) => {
        const rowLevel = (rowData?.[levelFieldName] || 0) * 1;

        return (
          <TableCell
            key={`table-body-contents-${rowIndex}-${columnIdx}`}
            className={`table-${tableName}-body-cell-${columnIdx} ${column.isSticky ? 'stickyCell' : 'relativeCell'}`}
            onClick={
              column?.stopClickEvent
                ? (e) => {
                    e.stopPropagation();
                  }
                : undefined
            }
            sx={{
              ...(column.isSticky
                ? {
                    position: 'sticky',
                    zIndex: 105,
                  }
                : { zIndex: 10 }),
              ...column.customBodyCellStyles,
              ...(levelFieldName && columnOptions?.[columnIdx - 1]?.field === levelFieldName
                ? { position: 'sticky' }
                : {}),
            }}
          >
            <div className="cellState">
              <div />
            </div>
            {levelFieldName && columnOptions?.[columnIdx - 1]?.field === levelFieldName && isHasChild && (
              <StyledTreeCollapse
                isHasChild={isHasChild}
                onClick={() => onChangeIsShowChild(rowIndex, !isShowChild)}
                level={rowLevel + (rootLevel ? -1 : 0)}
                isShowChild={isShowChild}
              >
                <ArrowDownIcon
                  width={'10px'}
                  height={'8px'}
                />
              </StyledTreeCollapse>
            )}
            <StyledCellContainer
              level={
                levelFieldName && columnOptions?.[columnIdx - 1]?.field === levelFieldName
                  ? isHasChild
                    ? rowLevel + (rootLevel ? 0 : 1)
                    : rowLevel + (rootLevel ? -1 : 0)
                  : 0
              }
            >
              <OverflowTip hiddenTooltip={hiddenTooltip || column.hiddenTooltip}>
                {column?.valueRenderAs ? column?.valueRenderAs(rowData) : rowData[column?.field]}
              </OverflowTip>
            </StyledCellContainer>

            {levelFieldName &&
              columnOptions?.[columnIdx - 1]?.field === levelFieldName &&
              isHasParent &&
              new Array<number>(rowLevel + (rootLevel ? -1 : 0)).fill(0).map((item, index) => {
                return (
                  <StyledTreeDivider
                    key={index}
                    level={index}
                  />
                );
              })}
            {lastStickyColumnIndex === columnIdx && <StickyDivider />}
          </TableCell>
        );
      })}
    </StyledTableRow>
  );
};

export default TableBodyRow;
