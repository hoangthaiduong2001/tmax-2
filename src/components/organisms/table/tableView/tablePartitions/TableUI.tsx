import { ElementRef, RefObject, useEffect, useMemo, useRef, useState } from 'react';

import { Stack, Table, TableBody, TableHead, TableRow } from '@mui/material';

import HeaderCheckBoxCell from '@/components/organisms/table/shared/components/HeaderCheckBoxCell';
import TableEmpty from '@/components/organisms/table/shared/components/TableEmpty';
import TableLoading from '@/components/organisms/table/shared/components/TableLoading';
import { OrderWidth, SelectBoxWidth } from '@/components/organisms/table/shared/constant';
import {
  HeaderLabel,
  StyledTableCellShowOrder,
  StyledTableContainer,
} from '@/components/organisms/table/shared/styled';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';
import TableHeaderCell from '@/components/organisms/table/tableView/tablePartitions/TableHeaderCell';
import TableBodyRow from '@/components/organisms/table/tableView/tablePartitions/TableRow';

import { MessageFieldFieldTypeEnum } from '@/apis/generated/data-contracts';

import { SortDirectionTypes } from '@/constants/table';
import { IPlainObject } from '@/types/common';
import { ISortInfo } from '@/types/tableReducer';
import { TTableViewUIProps } from '@/types/tableView';

const TableUI = <TRowDataType extends IPlainObject>({
  primaryKey,
  rows = [],
  columnOptions,
  onRowClick = undefined,
  isLoading,
  hiddenTooltip,
  sortOptions,
  onSortChange,
  selectedRows,
  hasSelectRows,
  isSingleSelect = false,
  onClickCheckAll,
  onClickCheckRow,
  showOrderNumber,
  tableName,
  useClickedToSelect = false,
  minHeight,
  maxHeight,
  dispatch,
  levelFieldName,
  rootLevel = 1,
  tableEmptyText,
  currentStartOrder,
  handleOpenIncludeCollapse,
}: TTableViewUIProps<TRowDataType>) => {
  const tableContainerRef = useRef<HTMLDivElement>();
  const headerRef = useRef<ElementRef<typeof TableRow>>(null);
  const bodyRef = useRef<ElementRef<typeof TableBody>>(null);
  const isNew = useRef<boolean>(true);

  const [, forceRerender] = useState<IPlainObject>({});

  const [hiddenRowsByPrimaryKey, setHiddenRowsByPrimaryKey] = useState<string[]>([]);

  const lastStickyColumnIndex = useMemo(
    () => columnOptions.findLastIndex((column) => column.isSticky),
    [columnOptions]
  );

  const totalWidthColumnsHasDefaultWidth = columnOptions.reduce((acc, cur) => {
    return acc + (cur.width || 0);
  }, 0);

  const numberColumnsWithoutWidthConfig = columnOptions.reduce((acc, cur) => {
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

  const getStartIndex = useMemo((): number => {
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

  const setStickyColumnPosition = () => {
    if (headerRef.current) {
      Array.from(headerRef.current.children as HTMLCollectionOf<HTMLElement>)?.map((item: HTMLElement, idx: number) => {
        if (item.style.position === 'sticky') {
          const bodyCells = document.getElementsByClassName(
            `table-${tableName}-body-cell-${getNewIndexFromDom(idx)}`
          ) as HTMLCollectionOf<HTMLElement>;
          let leftPosition = 0;
          for (let i = 0; i < idx; i++) {
            if (headerRef.current) {
              leftPosition = headerRef.current.children[i].clientWidth + leftPosition;
            }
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
      totalWidthColumnsHasDefaultWidth + (hasSelectRows ? SelectBoxWidth : 0) + (showOrderNumber ? OrderWidth : 0);

    setListInitWidthOfHeaderCell((prev) => {
      if (tableContainerRef.current) {
        const defaultWidth =
          (tableContainerRef.current?.clientWidth - realUsedWidth) /
          (columnOptions.length - numberColumnsWithoutWidthConfig);

        let widthFinally = width;

        if (columnOptions.length === numberColumnsWithoutWidthConfig) {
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

          const cellWidth = Math.floor(headerRefCurrentChildren[currentIndex].clientWidth - 0.5);

          headerRefCurrentChildren[currentIndex].style.width =
            (cellWidth > 0 ? Math.min(cellWidth, widthFinally) : widthFinally) + 'px';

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

  const onChangeWidth = (width: number, index: number) => {
    const currentIndex = getNewIndexFromColumnOption(index);

    forceRerender((prev) => {
      if (headerRef.current) {
        (headerRef.current.children[currentIndex] as HTMLElement).style.width = Math.floor(width) + 'px';
      }

      setStickyColumnPosition();
      isNew.current = false;
      return prev;
    });
  };

  const handleClickRow = (event: React.MouseEvent, row: TRowDataType) => {
    onRowClick?.(row, event);

    if (useClickedToSelect) {
      dispatch && TableViewActions.changeSelectedRows(dispatch)([row]);
    }
  };

  const handleSort = ({ field }: { field: string }) => {
    let sort: ISortInfo;
    if (field === sortOptions?.field) {
      sort = {
        field: field,
        direction: sortOptions?.direction === SortDirectionTypes.ASC ? SortDirectionTypes.DESC : SortDirectionTypes.ASC,
      };
    } else {
      sort = {
        field: field,
        direction: SortDirectionTypes.ASC,
      };
    }
    onSortChange?.(sort);
  };

  const isSelectedRow = (row: TRowDataType): boolean => {
    if (Array.isArray(primaryKey)) {
      let isSelected = false;
      for (const primaryValues of selectedRowsPrimaryValue) {
        if (Array.isArray(primaryValues)) {
          let isEqual = true;
          for (const key of primaryKey) {
            if (!primaryValues.includes(row[key])) {
              isEqual = false;
              break;
            }
          }
          if (isEqual) {
            isSelected = true;
            break;
          }
        }
      }
      return isSelected;
    } else {
      return selectedRowsPrimaryValue.includes(row[primaryKey as string] as string) || false;
    }
  };

  const [tableData, setTableData] = useState<
    (TRowDataType & { hasParent: boolean; hasChild: boolean; isShowChild: boolean })[]
  >([]);

  const removeRowToHiddenRows = (rowIds: string[]) => {
    const filteredHiddenRows = [...hiddenRowsByPrimaryKey].filter((primaryKey) => !rowIds.includes(primaryKey));
    setHiddenRowsByPrimaryKey(filteredHiddenRows);
  };

  const addRowToHiddenRows = (rowIds: string[]) => {
    const hiddenRows = [...new Set([...hiddenRowsByPrimaryKey, ...rowIds])];
    setHiddenRowsByPrimaryKey(hiddenRows);
  };

  const onChangeIsShowChild = (idx: number, open = false) => {
    if (levelFieldName) {
      open && handleOpenIncludeCollapse?.(idx);
      const childRowsPrimaryKey: string[] = [];
      const currentRowLevel = +rows[idx][levelFieldName];
      for (let i = idx + 1; i < rows.length; i++) {
        const isNextParentRow = +rows[i][levelFieldName] <= currentRowLevel;

        if (isNextParentRow) {
          break;
        }
        childRowsPrimaryKey.push(String(rows[i]?.[primaryKey] || '') + i);
      }

      if (open) {
        removeRowToHiddenRows(childRowsPrimaryKey);
      } else {
        addRowToHiddenRows(childRowsPrimaryKey);
      }
    }
  };

  const onClickCheckBox = ({ checked, rowIndex, row }: { rowIndex?: number; checked: boolean; row?: TRowDataType }) => {
    onClickCheckRow({ row, checked });
    if (checked && rowIndex !== undefined) {
      const temp = [...tableData];

      temp[rowIndex].isShowChild = true;

      setTableData;
    }
  };

  useEffect(() => {
    if (levelFieldName) {
      if (rows?.length && rows[0]?.[levelFieldName] !== undefined) {
        const formatRows: (TRowDataType & { hasParent: boolean; hasChild: boolean; isShowChild: boolean })[] = rows.map(
          (row, index: number) => {
            const rowLevel = (row?.[levelFieldName] || 0) * 1;

            const newData: TRowDataType & { hasParent: boolean; hasChild: boolean; isShowChild: boolean } = {
              ...row,
              hasParent: false,
              hasChild: false,
              isShowChild: true,
            };

            if (index < rows.length - 1) {
              if (rowLevel < rows[index + 1]?.[levelFieldName] * 1) {
                newData.hasChild = true;
              }
            }

            if (index > 0) {
              if (rowLevel === rootLevel * 1) {
                return newData;
              }

              newData.hasParent = true;
            }

            return newData;
          }
        );
        setTableData(formatRows);
      }
      return;
    }
    setTableData(rows.map((item) => ({ ...item, hasParent: false, hasChild: false, isShowChild: true })));
  }, [rows, levelFieldName]);

  const selectedRowsPrimaryValue = useMemo<string[]>(() => {
    return (
      selectedRows?.map((row) => {
        if (Array.isArray(primaryKey)) {
          return primaryKey.map((key) => row[key]);
        } else {
          return row[primaryKey];
        }
      }) || []
    );
  }, [selectedRows]);

  useEffect(() => {
    if (!isNew.current && bodyRef.current) {
      Array.from(bodyRef.current.children as HTMLCollectionOf<HTMLElement>).forEach((bodyRow) => {
        const bodyCells = Array.from(bodyRow.children as HTMLCollectionOf<HTMLElement>);
        for (let i = getStartIndex; i < bodyCells.length; i++) {
          if (headerRef.current) {
            if ((headerRef.current.children[i] as HTMLElement).style.position !== 'sticky') break;
            bodyCells[i].style.left = (headerRef.current.children[i] as HTMLElement).style.left;
          }
        }
      });
    }
  }, [tableData]);

  useEffect(() => {
    columnOptions.sort((a, b) => Number(b.isSticky || false) - Number(a.isSticky || false));
  }, [columnOptions]);

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      setHeaderWidth(entries[0].contentRect.width);
    });
    observer.observe(tableContainerRef.current as HTMLDivElement);
    return () => {
      tableContainerRef.current && observer.unobserve(tableContainerRef.current);
    };
  }, []);

  const rowIndexsWithSequence = useMemo(() => {
    let index = currentStartOrder || 0;
    return rows.map((row) => {
      if (!row?.isReadOnly) {
        index++;
        return String(index);
      }

      return '-';
    });
  }, [rows, currentStartOrder]);

  useEffect(() => {
    setHiddenRowsByPrimaryKey([]);
  }, [rows]);

  return (
    <Stack
      sx={{
        width: '100%',
        position: 'relative',
        minHeight: minHeight ? minHeight + 'px' : undefined,
        maxHeight: maxHeight ? maxHeight + 'px' : undefined,
      }}
      ref={tableContainerRef as RefObject<HTMLDivElement>}
    >
      <StyledTableContainer width={headerWidth}>
        <Table
          sx={{
            tableLayout: 'fixed',
            zIndex: 100,
          }}
        >
          <TableHead
            sx={{
              position: 'sticky',
              left: 0,
              top: 0,
              backgroundColor: 'white',
              zIndex: 200,
              pointerEvents: isLoading ? 'none' : 'auto',
            }}
          >
            <TableRow ref={headerRef}>
              {hasSelectRows && (
                <HeaderCheckBoxCell
                  rowsCount={rows.length}
                  selectedRowsCount={selectedRows?.length || 0}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    !isLoading && onClickCheckAll?.(e.target.checked);
                  }}
                  disabled={isSingleSelect}
                />
              )}

              {showOrderNumber && (
                <StyledTableCellShowOrder hasSelectRows={hasSelectRows}>
                  <HeaderLabel>No</HeaderLabel>
                </StyledTableCellShowOrder>
              )}

              {columnOptions.map((column, idx) => (
                <TableHeaderCell
                  onChangeInitWidth={onChangeInitWidth}
                  key={`table-head-row-${idx}`}
                  column={column}
                  onSortClick={handleSort}
                  sortInfo={sortOptions}
                  onChangeWidth={onChangeWidth}
                  index={idx}
                  lastStickyColumn={lastStickyColumnIndex}
                  width={column.width}
                  isLoading={isLoading}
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
              <TableEmpty numOfColumns={columnOptions.length + getStartIndex}>
                {tableEmptyText ? tableEmptyText : undefined}
              </TableEmpty>
            ) : (
              <>
                {tableData.map((row, dataIndex) => {
                  let isUseClickedEffect = !hasSelectRows && useClickedToSelect;

                  if (isUseClickedEffect) {
                    if (Array.isArray(primaryKey)) {
                      for (const key of primaryKey) {
                        if (selectedRows?.[0]?.[key] === row?.[key]) {
                          isUseClickedEffect = false;
                          break;
                        }
                      }
                    } else {
                      if (selectedRows?.[0]?.[primaryKey] !== row?.[primaryKey]) {
                        isUseClickedEffect = false;
                      }
                    }
                  }

                  let isShow = true;
                  let hasChild = false;
                  let isShowChild = false;
                  let isHasParent = false;

                  if (levelFieldName) {
                    isShow = !hiddenRowsByPrimaryKey.includes(String(row[primaryKey] || '') + dataIndex);
                    const nextRow = rows[dataIndex + 1];
                    hasChild = +nextRow?.[levelFieldName] > +row[levelFieldName];

                    if (hasChild) {
                      isShowChild = !hiddenRowsByPrimaryKey.includes(
                        String(nextRow[primaryKey] || '') + (dataIndex + 1)
                      );
                    }

                    if (
                      row?.include &&
                      MessageFieldFieldTypeEnum[row?.fieldType] === MessageFieldFieldTypeEnum.INCLUDE
                    ) {
                      hasChild = true;
                    }

                    isHasParent = +row[levelFieldName] > rootLevel;
                  }

                  return (
                    <TableBodyRow<TRowDataType>
                      isShowCursor={!!onRowClick}
                      columnOptions={columnOptions}
                      hasSelectRows={hasSelectRows}
                      rowIndex={dataIndex}
                      rowData={row}
                      isSelected={isSelectedRow(row)}
                      handleClickRow={handleClickRow}
                      onClickCheckRow={onClickCheckBox}
                      key={dataIndex}
                      hiddenTooltip={hiddenTooltip}
                      lastStickyColumnIndex={lastStickyColumnIndex}
                      showOrderNumber={showOrderNumber}
                      tableName={tableName}
                      useClickedToSelect={!!selectedRows?.length && isUseClickedEffect}
                      isShowChild={isShowChild}
                      isHasChild={hasChild}
                      isHasParent={isHasParent}
                      onChangeIsShowChild={onChangeIsShowChild}
                      levelFieldName={levelFieldName}
                      isShow={isShow}
                      rootLevel={rootLevel}
                      sequence={rowIndexsWithSequence[dataIndex]}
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

export default TableUI;
