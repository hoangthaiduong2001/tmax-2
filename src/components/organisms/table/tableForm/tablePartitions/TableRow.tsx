import { Control, Controller, FieldErrors, FieldValues } from 'react-hook-form';

import { Box, MenuItem, TableCell, Tooltip } from '@mui/material';

import BodyCheckBoxCell from '@/components/organisms/table/shared/components/BodyCheckBoxCell';
import OverflowTip from '@/components/organisms/table/shared/components/OverflowTip';
import { StyledTableCellShowOrder, StyledTableRow } from '@/components/organisms/table/shared/styled';
import {
  StickyDivider,
  StyledExpandView,
  StyledOutlinedInput,
  StyledSelect,
  StyledTreeCollapse,
  StyledTreeDivider,
} from '@/components/organisms/table/tableForm/tablePartitions/styled';

import { ArrowDownIcon } from '@/assets/icons';

import { IPlainObject } from '@/types/common';
import { TTableFormColumn } from '@/types/tableForm';

type TableRowProps<TRowDataType extends IPlainObject> = {
  hasSelectRows?: boolean;
  rowIndex: number;
  columnOptions: TTableFormColumn<TRowDataType>[];
  rowData: TRowDataType;
  isSelected?: boolean;
  onClickCheckRow: ({ rowIndex, checked }: { rowIndex?: number; checked: boolean }) => void;
  control: Control<FieldValues>;
  errors?: FieldErrors<IPlainObject>;
  lastStickyColumnIndex?: number;
  tableName: string;
  isShowChild?: boolean;
  isHasChild?: boolean;
  isHasParent?: boolean;
  onChangeIsShowChild: (index: number, open: boolean) => void;
  maxLevel: number;
  levelFieldName?: string;
  isShow: boolean;
  rootLevel?: number;
  showOrderNumber?: boolean;
  fieldArrayControlName: string;
  orderNumber: string;
  handleResetMetaCheck: () => void;
};

type TBodyCell<TRowDataType extends IPlainObject> = {
  column: TTableFormColumn<TRowDataType>;
  row: TRowDataType;
  name?: string;
  index: number;
};

export enum ETableColumnTypes {
  INPUT = 'input',
  DROPDOWN = 'dropdown',
  TEXT = 'text',
}

const TableBodyRow = <TRowDataType extends IPlainObject>({
  hasSelectRows,
  rowIndex,
  columnOptions,
  rowData,
  isSelected = false,
  onClickCheckRow,
  control,
  errors = {},
  lastStickyColumnIndex,
  tableName,
  isShowChild = false,
  isHasChild = false,
  isHasParent = false,
  onChangeIsShowChild,
  maxLevel,
  levelFieldName = '',
  isShow,
  rootLevel,
  showOrderNumber,
  fieldArrayControlName,
  orderNumber,
  handleResetMetaCheck,
}: TableRowProps<TRowDataType>) => {
  const formValue: IPlainObject = {};
  const isReadOnly = Boolean(rowData?.['isReadOnly']);

  Object.keys(rowData).map((item: string) => {
    formValue[item] = rowData[item];
  });

  const isError = Object.keys(errors).length > 0;

  const renderBodyCell = ({ column, name = '', index }: TBodyCell<TRowDataType>) => {
    if (!isReadOnly && column.type === ETableColumnTypes.INPUT) {
      return (
        <Controller
          key={`Control-${name}-${index}`}
          name={`${fieldArrayControlName}.${index}.${name}`}
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, value = '' } }) => (
            <Tooltip
              title={errors?.[name]?.message as string}
              disableHoverListener={!errors?.[name]?.message}
              disableFocusListener
              disableTouchListener
              placement="bottom-start"
            >
              <StyledOutlinedInput
                id={`Input-${name}-${index}`}
                type="text"
                size="small"
                onChange={(e) => {
                  onChange(e);
                  handleResetMetaCheck();
                }}
                value={value}
                error={!!errors?.[name]?.message}
                autoComplete="off"
                placeholder={column?.placeholder}
                startAdornment={column?.startAdornment}
                endAdornment={column?.endAdornment}
                disabled={column?.disabled}
                inputProps={{ maxLength: column?.maxLength }}
              />
            </Tooltip>
          )}
        />
      );
    }

    if (!isReadOnly && column.type === ETableColumnTypes.DROPDOWN) {
      const { optionData = [], placeholderOption } = column;
      return (
        <Controller
          key={`Control-${name}-${index}`}
          name={`${fieldArrayControlName}.${index}.${name}`}
          control={control}
          rules={{ required: true }}
          render={({ field: { onChange, value = '' } }) => (
            <Tooltip
              title={errors?.[name]?.message as string}
              disableHoverListener={!errors?.[name]?.message}
              disableFocusListener
              disableTouchListener
              followCursor
              placement="bottom-start"
            >
              <StyledSelect
                isCapitalize={column?.isCapitalize}
                onChange={(e) => {
                  onChange(e);
                  handleResetMetaCheck();
                }}
                value={value}
                size="small"
                error={!!errors?.[name]?.message}
              >
                {placeholderOption?.label && placeholderOption?.value && (
                  <MenuItem
                    disabled
                    key={placeholderOption.label + placeholderOption.value}
                    value={placeholderOption.value}
                  >
                    {placeholderOption.label}
                  </MenuItem>
                )}
                {optionData.map((item, index) => {
                  return (
                    <MenuItem
                      key={index}
                      value={item.value}
                    >
                      {item.label}
                    </MenuItem>
                  );
                })}
              </StyledSelect>
            </Tooltip>
          )}
        />
      );
    }

    return (
      <OverflowTip hiddenTooltip={column.hiddenTooltip}>
        <Controller
          key={`Control-${name}-${index}`}
          name={`${fieldArrayControlName}.${index}.${name}`}
          control={control}
          rules={{ required: true }}
          render={({ field: { value } }) => (
            <>
              {column?.type === 'text' && column?.isHaveReadOnly === true && isReadOnly
                ? value
                : column?.valueRenderAs
                ? column?.valueRenderAs(index)
                : value}
            </>
          )}
        />
      </OverflowTip>
    );
  };

  return (
    <StyledTableRow
      key={`table-body-contents-${rowIndex}`}
      selected={false}
      isSelected={isSelected}
      isError={isError}
      isShow={isShow}
    >
      {hasSelectRows && (
        <BodyCheckBoxCell<TRowDataType>
          key={'table-body-contents-selection'}
          row={rowData}
          checked={isSelected}
          onChange={onClickCheckRow}
          rowIndex={rowIndex}
          isReadOnly={isReadOnly}
        />
      )}

      {showOrderNumber && (
        <StyledTableCellShowOrder hasSelectRows={hasSelectRows}>
          <div className="cellState" />
          {orderNumber}
        </StyledTableCellShowOrder>
      )}

      {columnOptions?.map((column, columnIdx) => {
        const rowLevel = (rowData[levelFieldName] || 0) * 1;

        return (
          <TableCell
            key={`table-body-contents-${rowIndex}-${columnIdx}`}
            className={`table-form-${tableName}-body-cell-${columnIdx} ${
              column.isSticky ? 'stickyCell' : 'relativeCell'
            }`}
            style={{
              ...{ padding: '8px !important' },

              ...(column.isSticky
                ? { position: 'sticky', zIndex: columnOptions?.[columnIdx]?.field === levelFieldName ? 120 : 101 }
                : { zIndex: 10 }),
              ...column.customBodyCellStyles,
            }}
          >
            <div className="cellState">
              <div />
            </div>
            <Box
              sx={{
                position: 'relative',
                display: 'flex',
                width: '100%',
                flex: 1,
              }}
            >
              {renderBodyCell({ column, row: rowData, name: column.field, index: rowIndex })}

              {columnOptions?.[columnIdx]?.field === levelFieldName && (
                <StyledExpandView maxLevel={maxLevel + (rootLevel ? -1 : 0)} />
              )}
            </Box>
            {columnOptions?.[columnIdx]?.field === levelFieldName && isHasChild && (
              <StyledTreeCollapse
                isHasChild={isHasChild}
                onClick={() => onChangeIsShowChild(rowIndex, !isShowChild)}
                level={maxLevel - rowLevel}
                isShowChild={isShowChild}
              >
                <ArrowDownIcon
                  width="10px"
                  height="8px"
                />
              </StyledTreeCollapse>
            )}

            {columnOptions?.[columnIdx]?.field === levelFieldName &&
              isHasParent &&
              new Array<number>(rowLevel - (rootLevel ? 1 : 0)).fill(0).map((item, index) => {
                return (
                  <StyledTreeDivider
                    key={index}
                    level={maxLevel - index + (rootLevel ? -1 : 0)}
                  />
                );
              })}
            {column.field !== levelFieldName && lastStickyColumnIndex === columnIdx && <StickyDivider />}
          </TableCell>
        );
      })}
    </StyledTableRow>
  );
};

export default TableBodyRow;
