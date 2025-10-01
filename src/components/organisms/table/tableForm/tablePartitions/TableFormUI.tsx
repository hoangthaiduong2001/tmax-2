import { ElementRef, RefObject, useEffect, useMemo, useRef, useState } from 'react';
import { FieldErrors } from 'react-hook-form';

import { Stack, Table, TableBody, TableHead, TableRow } from '@mui/material';

import HeaderCheckBoxCell from '@/components/organisms/table/shared/components/HeaderCheckBoxCell';
import TableEmpty from '@/components/organisms/table/shared/components/TableEmpty';
import TableLoading from '@/components/organisms/table/shared/components/TableLoading';
import {
  CustomOrderWidth,
  OrderWidth,
  SelectBoxWidth,
  TableFormPrimaryKey,
} from '@/components/organisms/table/shared/constant';
import {
  HeaderLabel,
  StyledTableCellShowOrder,
  StyledTableContainer,
} from '@/components/organisms/table/shared/styled';
import TableHeaderCell from '@/components/organisms/table/tableForm/tablePartitions/TableHeaderCell';
import TableBodyRow from '@/components/organisms/table/tableForm/tablePartitions/TableRow';

import { getNestedObjectPropertyFromPath } from '@/utils/helpers/format';

import { IPlainObject } from '@/types/common';
import { TTableFormUIProps } from '@/types/tableForm';

const TableFormUI = <TRowDataType extends IPlainObject, TModel extends IPlainObject>({
  rows = [],
  columnOptions,
  isLoading,
  selectedRows,
  hasSelectRows,
  isSingleSelect = false,
  onClickCheckAll,
  onClickCheckRow,
  formErrors,
  control,
  tableName = 'table',
  maxHeight,
  levelFieldName,
  rootLevel = 1,
  showOrderNumber,
  fieldArrayControlName = 'formData',
  orderColumnTitle = 'No',
  handleOpenIncludeCollapse,
  getValues,
  setValue,
}: TTableFormUIProps<TRowDataType, TModel>) => {
  const tableContainerRef = useRef<HTMLDivElement>();
  const headerRef = useRef<ElementRef<typeof TableRow>>(null);
  const bodyRef = useRef<ElementRef<typeof TableBody>>(null);
  const isNew = useRef<boolean>(true);

  const [hiddenRowsByPrimaryKey, setHiddenRowsByPrimaryKey] = useState<string[]>([]);
  const lastStickyColumnIndex = useMemo(
    () => columnOptions.findLastIndex((column) => column.isSticky),
    [columnOptions]
  );

  const usedWidth = columnOptions.reduce((acc, cur) => {
    return acc + (cur.width || 0);
  }, 0);

  const numberColumnsSetWidth = columnOptions.reduce((acc, cur) => {
    return acc + (cur?.width ? 1 : 0);
  }, 0);

  const getNewIndexFromDom = (index: number) => {
    if (hasSelectRows && showOrderNumber) {
      return index - 2;
    }

    if (hasSelectRows || showOrderNumber) {
      return index - 1;
    }

    return index;
  };

  const getNewIndexFromColumnOption = (index: number) => {
    if (hasSelectRows && showOrderNumber) {
      return index + 2;
    }

    if (hasSelectRows || showOrderNumber) {
      return index + 1;
    }

    return index;
  };

  const getStartIndex = useMemo(() => {
    if (hasSelectRows && showOrderNumber) {
      return 2;
    }

    if (hasSelectRows || showOrderNumber) {
      return 1;
    }

    return 0;
  }, [hasSelectRows, showOrderNumber]);

  const [, setListInitWidthOfHeaderCell] = useState<IPlainObject>({});
  const [headerWidth, setHeaderWidth] = useState<number>();

  const onChangeWidth = (width: number, index: number) => {
    const currentIndex = getNewIndexFromColumnOption(index);

    const realWidth = Math.floor(width);
    if (headerRef.current) {
      const headerRefCurrentChild = headerRef.current.children as HTMLCollectionOf<HTMLElement>;

      headerRefCurrentChild[currentIndex].style.width = Math.floor(realWidth) + 'px';

      Array.from(headerRefCurrentChild)?.map((item, idx) => {
        if (item.style.position === 'sticky') {
          const bodyCells = document.getElementsByClassName(
            `table-form-${tableName}-body-cell-${getNewIndexFromDom(idx)}`
          ) as HTMLCollectionOf<HTMLElement>;
          let leftPosition = 0;
          for (let i = 0; i < idx; i++) {
            leftPosition = headerRefCurrentChild[i].clientWidth + leftPosition;
          }

          Array.from(bodyCells).forEach((bodyCell) => {
            bodyCell.style.left = leftPosition + 'px';
          });

          item.style.left = leftPosition + 'px';
        }
      });
    }
  };

  const onChangeInitWidth = (index: number, width: number) => {
    const currentIndex = getNewIndexFromColumnOption(index);

    const realUsedWidth =
      usedWidth +
      (hasSelectRows ? SelectBoxWidth : 0) +
      (showOrderNumber ? (orderColumnTitle !== 'No' ? CustomOrderWidth : OrderWidth) : 0);

    setListInitWidthOfHeaderCell((prev) => {
      if (tableContainerRef.current) {
        const defaultWidth =
          (tableContainerRef.current?.clientWidth - realUsedWidth) / (columnOptions.length - numberColumnsSetWidth);

        let widthFinally = width;

        if (columnOptions.length === numberColumnsSetWidth) {
          widthFinally = columnOptions[index].width as number;
        } else {
          if (prev[index]?.isChange) {
            if (columnOptions[index]?.width) {
              widthFinally = columnOptions[index].width as number;
              prev[index].initWidth = columnOptions[index].width;
            } else if (realUsedWidth < tableContainerRef.current?.clientWidth) {
              widthFinally = defaultWidth;
            } else {
              widthFinally = prev[index].initWidth + 20;
            }
          } else {
            prev[index] = { isChange: true, initWidth: widthFinally };

            if (columnOptions[index]?.width) {
              prev[index].widthFinally = columnOptions[index].width;
              widthFinally = columnOptions[index].width as number;
            } else if (width < defaultWidth) {
              prev[index].widthFinally = defaultWidth;
              widthFinally = defaultWidth;
            } else {
              widthFinally = width;
              prev[index].widthFinally = width;
            }
          }
        }

        if (headerRef.current) {
          const headerRefCurrentChildren = headerRef.current.children as HTMLCollectionOf<HTMLElement>;

          headerRefCurrentChildren[currentIndex].style.width = widthFinally + 'px';

          const item = headerRefCurrentChildren[currentIndex];
          if (columnOptions[index].isSticky) {
            const bodyCells = document.getElementsByClassName(
              `table-form-${tableName}-body-cell-${getNewIndexFromDom(currentIndex)}`
            ) as HTMLCollectionOf<HTMLElement>;

            let leftPosition = 0;
            for (let i = 0; i < currentIndex; i++) {
              leftPosition = headerRefCurrentChildren[i].clientWidth + leftPosition;
            }

            Array.from(bodyCells).forEach((bodyCell) => {
              bodyCell.style.left = leftPosition + 'px';
            });

            item.style.left = leftPosition + 'px';
            item.style.position = 'sticky';
          }
        }

        return prev;
      }
    });

    isNew.current = false;
  };

  const isSelectedRow = (index: number): boolean => {
    return selectedRows.findIndex((item) => item === index) > -1;
  };

  const [maxLevel, setMaxLevel] = useState<number>(0);

  const removeRowToHiddenRows = (rowIds: string[]) => {
    const filteredHiddenRows = [...hiddenRowsByPrimaryKey].filter((primaryKey) => !rowIds.includes(primaryKey));
    setHiddenRowsByPrimaryKey(filteredHiddenRows);
  };

  const addRowToHiddenRows = (rowIds: string[]) => {
    const hiddenRows = [...hiddenRowsByPrimaryKey, ...rowIds];
    setHiddenRowsByPrimaryKey(hiddenRows);
  };

  const onChangeIsShowChild = (rowIndex: number, open = false) => {
    if (levelFieldName) {
      open && handleOpenIncludeCollapse?.(rowIndex, levelFieldName);

      const childRowsPrimaryKey: string[] = [];
      const currentRowLevel = +rows[rowIndex][levelFieldName];
      for (let i = rowIndex + 1; i < rows.length; i++) {
        const isNextParentRow = +rows[i][levelFieldName] <= currentRowLevel;
        if (isNextParentRow) {
          break;
        }
        childRowsPrimaryKey.push(rows[i]?.[TableFormPrimaryKey]);
      }

      if (open) {
        removeRowToHiddenRows(childRowsPrimaryKey);
      } else {
        addRowToHiddenRows(childRowsPrimaryKey);
      }
    }
  };

  const onClickCheckBox = ({ rowIndex, checked }: { rowIndex?: number; checked: boolean }) => {
    onClickCheckRow?.({ rowIndex, checked });

    if (checked && rowIndex !== undefined) {
      const isHidden = hiddenRowsByPrimaryKey.findIndex((x) => x === rows?.[rowIndex + 1]?.[TableFormPrimaryKey]) > -1;

      if (levelFieldName && isHidden) {
        for (let i = rowIndex + 1; i < rows.length; i++) {
          if (rows[rowIndex]?.[levelFieldName] < rows[i]?.[levelFieldName]) {
            setHiddenRowsByPrimaryKey((prev) => prev.filter((x) => x !== rows?.[i]?.[TableFormPrimaryKey]));
            continue;
          }

          break;
        }
      }
    }
  };

  useEffect(() => {
    let maxLV = 0;
    rows.map((row) => {
      if (levelFieldName) {
        const isShow = !hiddenRowsByPrimaryKey.includes(row[TableFormPrimaryKey]);

        const rowLevel = +row?.[levelFieldName] || 0;

        if (maxLV < rowLevel && isShow) {
          maxLV = rowLevel;
        }
      }
    });

    setMaxLevel(maxLV);
  }, [hiddenRowsByPrimaryKey, rows]);

  useEffect(() => {
    const index = columnOptions.findIndex((item) => item.field === levelFieldName);

    if (headerRef.current && rows.length && levelFieldName && rows[0]?.[levelFieldName] !== undefined && index > -1) {
      onChangeWidth(((columnOptions[index]?.width || 25) as number) + (maxLevel + (rootLevel ? 0 : -1)) * 15, index);
    }
  }, [maxLevel, rootLevel]);

  useEffect(() => {
    columnOptions.sort((a, b) => Number(b.isSticky || false) - Number(a.isSticky || false));
  }, [columnOptions]);

  useEffect(() => {
    if (!isNew.current && bodyRef.current) {
      Array.from(bodyRef.current.children as HTMLCollectionOf<HTMLElement>).forEach((bodyRow) => {
        const bodyCells = Array.from(bodyRow.children as HTMLCollectionOf<HTMLElement>);
        for (let i = getStartIndex; i < bodyCells.length; i++) {
          if (headerRef.current) {
            const headerRefCurrentChildren = headerRef.current.children as HTMLCollectionOf<HTMLElement>;

            if (headerRefCurrentChildren[i].style.position !== 'sticky') {
              break;
            }

            bodyCells[i].style.left = headerRefCurrentChildren[i].style.left;
          }
        }
      });
    }
  }, [rows]);

  useEffect(() => {
    setHeaderWidth(tableContainerRef.current?.clientWidth);
    if (headerRef?.current) {
      const headerRefCurrentChildren = headerRef.current.children as HTMLCollectionOf<HTMLElement>;

      if (hasSelectRows) {
        headerRefCurrentChildren[0].style.width = SelectBoxWidth.toString();
        headerRefCurrentChildren[0].style.left = '0';
      }
    }
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      setHeaderWidth(entries[0].contentRect.width);
    });
    observer.observe(tableContainerRef.current as HTMLDivElement);
    return () => {
      tableContainerRef.current && observer.unobserve(tableContainerRef.current);
    };
  }, []);

  const rowIndexsWithOrderNumber = useMemo(() => {
    let index = 0;
    return rows.map((row) => {
      if (!row?.isReadOnly) {
        index++;
        return String(index);
      }

      return '-';
    });
  }, [rows]);

  return (
    <Stack
      sx={{
        width: '100%',
        maxHeight: maxHeight ? maxHeight + 'px' : undefined,
      }}
      ref={tableContainerRef as RefObject<HTMLDivElement>}
    >
      <StyledTableContainer width={headerWidth}>
        <Table
          sx={{
            tableLayout: 'fixed',
            width: '100%',
          }}
        >
          <TableHead sx={{ position: 'sticky', left: 0, top: 0, backgroundColor: 'white', zIndex: 200 }}>
            <TableRow ref={headerRef}>
              {hasSelectRows && (
                <HeaderCheckBoxCell
                  rowsCount={rows.length}
                  selectedRowsCount={selectedRows?.length || 0}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    onClickCheckAll?.(e.target.checked);
                  }}
                  disabled={isSingleSelect}
                />
              )}

              {showOrderNumber && (
                <StyledTableCellShowOrder
                  hasSelectRows={hasSelectRows}
                  orderColumnTitle={orderColumnTitle}
                >
                  <HeaderLabel>{orderColumnTitle}</HeaderLabel>
                </StyledTableCellShowOrder>
              )}

              {columnOptions.map((column, idx) => (
                <TableHeaderCell
                  onChangeInitWidth={onChangeInitWidth}
                  key={`table-head-row-${idx}`}
                  column={column}
                  onChangeWidth={onChangeWidth}
                  index={idx}
                  lastStickyColumn={lastStickyColumnIndex}
                />
              ))}
            </TableRow>
          </TableHead>
          <TableBody
            sx={{ position: 'relative' }}
            ref={bodyRef}
          >
            <TableLoading isLoading={isLoading} />
            {rows.length === 0 ? (
              <TableEmpty numOfColumns={columnOptions.length + getStartIndex} />
            ) : (
              <>
                {rows.map((row, rowIndex) => {
                  let isShow = true;
                  let hasChild = false;
                  let isShowChild = false;
                  let isHasParent = false;

                  if (levelFieldName) {
                    isShow = !hiddenRowsByPrimaryKey.includes(row[TableFormPrimaryKey]);
                    const nextRow = rows[rowIndex + 1];
                    hasChild = +nextRow?.[levelFieldName] > +row[levelFieldName];
                    if (hasChild) {
                      isShowChild = !hiddenRowsByPrimaryKey.includes(nextRow[TableFormPrimaryKey]);
                    }
                    isHasParent = +row[levelFieldName] > rootLevel;
                  }

                  if (row?.include) {
                    hasChild = true;
                  }

                  let err = getNestedObjectPropertyFromPath(fieldArrayControlName, formErrors);

                  if (Array.isArray(err)) {
                    err = err[rowIndex];
                  }

                  const handleResetMetaCheck = (() => {
                    let done = false;
                    return () => {
                      if (!done) {
                        done = true;
                        const metaCheck = getValues?.(`${fieldArrayControlName}.${rowIndex}.metaCheck`);

                        if (metaCheck !== undefined) {
                          setValue?.(`${fieldArrayControlName}.${rowIndex}.metaCheck`, undefined);
                        }
                      }
                    };
                  })();

                  return (
                    <TableBodyRow<TRowDataType>
                      columnOptions={columnOptions}
                      hasSelectRows={hasSelectRows}
                      rowIndex={rowIndex}
                      rowData={row}
                      isSelected={isSelectedRow(rowIndex)}
                      onClickCheckRow={onClickCheckBox}
                      key={rowIndex + tableName + row[TableFormPrimaryKey]}
                      control={control}
                      errors={err as FieldErrors<IPlainObject>}
                      lastStickyColumnIndex={lastStickyColumnIndex}
                      tableName={tableName}
                      isShowChild={isShowChild}
                      isHasChild={hasChild}
                      isHasParent={isHasParent}
                      onChangeIsShowChild={onChangeIsShowChild}
                      maxLevel={maxLevel}
                      levelFieldName={levelFieldName}
                      isShow={isShow}
                      rootLevel={rootLevel}
                      showOrderNumber={showOrderNumber}
                      fieldArrayControlName={fieldArrayControlName}
                      orderNumber={rowIndexsWithOrderNumber[rowIndex]}
                      handleResetMetaCheck={handleResetMetaCheck}
                    />
                  );
                })}
              </>
            )}
          </TableBody>
        </Table>
      </StyledTableContainer>
    </Stack>
  );
};

export default TableFormUI;
