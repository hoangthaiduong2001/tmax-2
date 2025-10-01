import { ElementRef, RefObject, useEffect, useMemo, useRef, useState } from 'react';

import { Box, Stack, Table, TableBody, TableHead, TableRow } from '@mui/material';

import TableEmpty from '@/components/organisms/table/shared/components/TableEmpty';
import TableLoading from '@/components/organisms/table/shared/components/TableLoading';
import {
  HeaderLabel,
  StyledTableCellShowOrder,
  StyledTableContainer,
} from '@/components/organisms/table/shared/styled';
import HandleNode from '@/components/organisms/table/tableMapping/tablePartitions/HandleNode';
import TableHeaderCell from '@/components/organisms/table/tableMapping/tablePartitions/TableHeaderCell';
import TableBodyRow from '@/components/organisms/table/tableMapping/tablePartitions/TableRow';

import { MessageFieldFieldTypeEnum } from '@/apis/generated/data-contracts';

import { IPlainObject } from '@/types/common';
import { ITableViewColumnOption, TTableMappingUIProps } from '@/types/tableView';

const TableUI = <TRowDataType extends IPlainObject = IPlainObject>({
  rows = [],
  columnOptions,
  isLoading,
  tableName,
  maxHeight,
  levelFieldName = 'lv',
  rootLevel = 1,
  isLeftTable = false,
  addEdge,
  deleteEdge,
  nodeConnectedList,
  edges,
  isTarget,
  mappingKey = 'INDEX_MAPPING',
  primaryKey = 'resourceId',
  handleOpenIncludeCollapse,
  repaintEdges,
  clearEdgesLine,
}: TTableMappingUIProps<TRowDataType>) => {
  const tableContainerRef = useRef<HTMLDivElement>();
  const headerRef = useRef<ElementRef<typeof TableRow>>(null);
  const bodyRef = useRef<ElementRef<typeof TableBody>>(null);
  const isNew = useRef<boolean>(true);
  const aref = useRef<HTMLDivElement | null>(null);
  let nodeIdMapping: string[] = [];

  const [, forceRerender] = useState<IPlainObject>({});

  const lastStickyColumnIndex = useMemo(
    () => columnOptions.findLastIndex((column) => column.isSticky),
    [columnOptions]
  );

  const totalWidthColumnsHasDefaultWidth = columnOptions.reduce((acc, cur) => {
    if (cur.width) {
      acc += cur.width;
    }
    return acc;
  }, 0);

  const numberColumnsWithoutWidthConfig = columnOptions.reduce((acc, cur) => {
    return (acc = acc + (cur.width ? 0 : 1));
  }, 0);

  const setStickyColumnPosition = () => {
    if (headerRef.current)
      Array.from(headerRef.current.children as HTMLCollectionOf<HTMLElement>)?.map((item: HTMLElement, idx: number) => {
        if (item.style.position === 'sticky') {
          const bodyCells = document.getElementsByClassName(
            `table-${tableName}-body-cell-${idx}`
          ) as HTMLCollectionOf<HTMLElement>;
          let leftPosition = 0;
          for (let i = 0; i < idx; i++) {
            if (headerRef.current) leftPosition = headerRef.current.children[i].clientWidth + leftPosition;
          }
          Array.from(bodyCells).forEach((bodyCell) => {
            bodyCell.style.left = leftPosition + 'px';
          });
          item.style.left = leftPosition + 'px';
        }
      });
  };

  const initTableColumnsWidth = (tableWidth: number) => {
    const remainingWidthCalculate = tableWidth - totalWidthColumnsHasDefaultWidth - 5 - 50;

    columnOptions?.map((column: ITableViewColumnOption<TRowDataType>, idx: number) => {
      const columnIndex = idx + 1;
      const columnWidth = column.width || Math.floor(remainingWidthCalculate / numberColumnsWithoutWidthConfig);
      if (headerRef.current) (headerRef.current.children[columnIndex] as HTMLElement).style.width = `${columnWidth}px`;
    });
    setStickyColumnPosition();
  };

  const onChangeWidth = (width: number, index: number) => {
    const currentIndex = index + 1;
    forceRerender((prev) => {
      if (headerRef.current) {
        (headerRef.current.children[currentIndex] as HTMLElement).style.width = Math.floor(width) + 'px';
        setStickyColumnPosition();
        isNew.current = false;
        return prev;
      }
    });
  };

  const removeDashLine = (id: string | number) => {
    deleteEdge(id, isTarget);
  };

  const [tableData, setTableData] = useState<
    (TRowDataType & { hasParent: boolean; hasChild: boolean; isShowChild: boolean })[]
  >([]);

  const [tableRows, setTableRows] = useState<(TRowDataType & { show: boolean })[]>([]);

  useEffect(() => {
    const data = rows.map((item) => {
      return { ...item, show: true };
    });
    setTableRows(data);
  }, [rows]);

  /* Check if children collapse exist connected line and append dash line from parent */
  const createDashLineForParentRow = () => {
    const sourceIds = edges.map((edge) => edge.source);
    const targetIds = edges.map((edge) => edge.target);
    const sourceMapTarget = edges.reduce((acc, edge) => {
      if (acc[edge.source]) {
        acc[edge.source].push(edge.target);
      } else {
        acc[edge.source] = [edge.target];
      }
      return acc;
    }, {});
    const targetMapSource = edges.reduce((acc, edge) => {
      if (acc[edge.target]) {
        acc[edge.target].push(edge.source);
      } else {
        acc[edge.target] = [edge.source];
      }
      return acc;
    }, {});
    for (let i = 0; i < tableRows.length - 1; i++) {
      const row = tableRows[i];
      const rowPrimaryValue = String(row[mappingKey]);
      if (!row.show) {
        continue;
      }
      const nextRow = tableRows[i + 1];
      if (nextRow.show) {
        //remove dash line if child is show
        if (
          nextRow[levelFieldName] > row[levelFieldName] &&
          MessageFieldFieldTypeEnum[row?.fieldType] !== MessageFieldFieldTypeEnum.INCLUDE
        ) {
          removeDashLine(rowPrimaryValue);
        }
      } else {
        //Check children is closing and has connect for create dash line from parent
        for (let j = i + 1; j < tableRows.length; j++) {
          const childRow = tableRows[j];
          const childRowPrimaryValue = String(childRow[mappingKey]);
          if (
            childRow[levelFieldName] > row[levelFieldName] &&
            MessageFieldFieldTypeEnum[row?.fieldType] !== MessageFieldFieldTypeEnum.INCLUDE
          ) {
            if (isTarget && targetIds.includes(childRowPrimaryValue)) {
              for (const value of targetMapSource[childRowPrimaryValue]) {
                addEdge({
                  source: String(value),
                  target: rowPrimaryValue,
                  isTempLine: true,
                });
              }
            }
            if (!isTarget && sourceIds.includes(childRowPrimaryValue)) {
              for (const value of sourceMapTarget[childRowPrimaryValue]) {
                addEdge({
                  source: rowPrimaryValue,
                  target: String(value),
                  isTempLine: true,
                });
              }
            }
          } else break;
        }
      }
    }
  };

  useEffect(() => {
    createDashLineForParentRow();
  }, [tableRows]);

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

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      initTableColumnsWidth(entries[0].contentRect.width);
    });
    observer.observe(tableContainerRef.current as HTMLDivElement);
    return () => {
      tableContainerRef.current && observer.unobserve(tableContainerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isNew.current && bodyRef.current) {
      Array.from(bodyRef.current.children as HTMLCollectionOf<HTMLElement>).forEach((bodyRow) => {
        const bodyCells = Array.from(bodyRow.children as HTMLCollectionOf<HTMLElement>);
        for (let i = 0; i < bodyCells.length; i++) {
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

  const checkHiddenChildExistConnect = (parentIdx: number) => {
    let isExist = false;
    for (let i = parentIdx + 1; i < tableRows.length; i++) {
      if (nodeConnectedList?.includes(`${tableRows[i][mappingKey]}${isTarget ? '-target' : '-source'}`)) {
        isExist = true;
        break;
      }
      if (tableRows[i][levelFieldName] <= tableRows[parentIdx][levelFieldName]) {
        isExist = false;
        break;
      }
    }
    return isExist;
  };

  const rowIndexWithOrderNumber = useMemo(() => {
    let index = 0;
    return rows.map((row) => {
      if (!row?.isReadOnly) {
        index++;
        return String(index);
      }

      return '-';
    });
  }, [rows]);

  const [hiddenRowsByPrimaryKey, setHiddenRowsByPrimaryKey] = useState<string[]>([]);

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

  useEffect(() => {
    repaintEdges?.();
  }, [rows, hiddenRowsByPrimaryKey]);

  return (
    <Stack
      width="100%"
      maxHeight={maxHeight ? maxHeight + 'px' : '100%'}
      direction={isLeftTable ? 'row' : 'row-reverse'}
      position="relative"
    >
      <Stack
        sx={{ width: 'calc(100% - 37px)', position: 'relative' }}
        ref={tableContainerRef as RefObject<HTMLDivElement>}
      >
        <StyledTableContainer
          onScroll={(e) => {
            if (aref.current) aref.current.scrollTop = e.currentTarget.scrollTop;
          }}
        >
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
                <StyledTableCellShowOrder>
                  <HeaderLabel>No</HeaderLabel>
                </StyledTableCellShowOrder>

                {columnOptions.map((column, idx) => (
                  <TableHeaderCell
                    key={`table-head-row-${idx}`}
                    column={column}
                    onSortClick={() => {
                      //
                    }}
                    sortInfo={{
                      field: '',
                      direction: 'asc',
                    }}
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
                <TableEmpty numOfColumns={columnOptions.length} />
              ) : (
                <>
                  {tableRows.map((row, dataIndex) => {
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
                        columnOptions={columnOptions}
                        rowIndex={dataIndex}
                        rowData={{ ...row, ...(mappingKey === 'INDEX_MAPPING' ? { sequence: dataIndex + 1 } : {}) }}
                        key={dataIndex}
                        lastStickyColumnIndex={lastStickyColumnIndex}
                        tableName={tableName}
                        isShowChild={isShowChild}
                        isHasChild={hasChild}
                        isHasParent={isHasParent}
                        onChangeIsShowChild={onChangeIsShowChild}
                        levelFieldName={levelFieldName}
                        isShow={isShow}
                        rootLevel={rootLevel}
                        orderNumber={rowIndexWithOrderNumber[dataIndex]}
                      />
                    );
                  })}
                </>
              )}
            </TableBody>
          </Table>
        </StyledTableContainer>
      </Stack>
      <Box
        height="41px"
        position="absolute"
        zIndex={1000}
        bgcolor="#fff"
        width="27px"
        top={0}
        right={isLeftTable ? 0 : 'auto'}
        left={!isLeftTable ? 0 : 'auto'}
      />
      <Box
        overflow="hidden"
        position="relative"
        paddingTop="41px"
        ref={aref}
        id={isLeftTable ? 'lNodesWrapper' : 'rNodesWrapper'}
      >
        {tableRows.map((item, idx) => {
          let isShow = true;
          let visibleConnectNode = true;
          if (item?.[levelFieldName] === rootLevel) nodeIdMapping = [item?.[mappingKey]];
          else {
            if (nodeIdMapping.length === item?.[levelFieldName])
              nodeIdMapping[nodeIdMapping.length - 1] = item?.[mappingKey];
            else {
              nodeIdMapping = [...nodeIdMapping.slice(0, item?.[levelFieldName] - 1), item?.[mappingKey]];
            }
          }
          if (levelFieldName) {
            isShow = !hiddenRowsByPrimaryKey.includes(String(item[primaryKey] || '') + idx);
            const nextRow = tableRows[idx + 1];
            const hasChild = +nextRow?.[levelFieldName] > +item[levelFieldName];
            if (hasChild) {
              const isChildHidden = !nextRow.show;
              if (isChildHidden) {
                visibleConnectNode = checkHiddenChildExistConnect(idx);
              } else if (
                item?.include &&
                MessageFieldFieldTypeEnum[item?.fieldType] === MessageFieldFieldTypeEnum.INCLUDE
              )
                visibleConnectNode = true;
              else {
                visibleConnectNode = false;
              }
            }
          }

          return (
            <Box
              key={nodeIdMapping.join('.')}
              height="33px"
              display={isShow ? 'flex' : 'none'}
              alignItems="center"
              padding="0 5px"
              borderBottom="1px solid transparent"
            >
              <HandleNode
                key={nodeIdMapping.join('.')}
                position={isLeftTable ? 'right' : 'left'}
                isShow={isShow}
                id={mappingKey === 'INDEX_MAPPING' ? (idx + 1).toString() : nodeIdMapping.join('.')}
                addEdge={addEdge}
                nodeConnectedList={nodeConnectedList}
                isTarget={isTarget}
                visible={visibleConnectNode}
                zIndex={idx}
              />
            </Box>
          );
        })}
      </Box>
    </Stack>
  );
};

export default TableUI;
