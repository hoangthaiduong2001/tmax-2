import { useEffect, useState } from 'react';

import { InfoOutlined } from '@mui/icons-material';
import { Box, Stack, Tooltip, Typography } from '@mui/material';

import TableActionsPanel from '@/components/organisms/table/tableView/layout/TableActionsPanel';
import { TableViewActions } from '@/components/organisms/table/tableView/state/action';
import TablePaging from '@/components/organisms/table/tableView/tablePartitions/TablePaging';
import TableUI from '@/components/organisms/table/tableView/tablePartitions/TableUI';

import { MessageFieldFieldTypeEnum } from '@/apis/generated/data-contracts';
import { useGetMessageDetailByResourceId } from '@/apis/hooks/message.hooks';

import { IPlainObject } from '@/types/common';
import { ISortInfo } from '@/types/tableReducer';
import { ITableView } from '@/types/tableView';

const TableView = <TRowDataType extends IPlainObject>({
  rows,
  columnOptions,
  selectedRows = [],
  dispatch,
  onRowClick,
  isSingleSelect,
  isLoading,
  hasSelectRows,
  primaryKey = '',
  hiddenTooltip = false,
  showOrderNumber,
  tableName,
  useClickedToSelect = false,
  minHeight,
  maxHeight,
  totalCountTitle,
  levelFieldName,
  actions,
  rootLevel,
  totalCountHelperMessage,
  tableConfig,
  showPaging,
  isShowTableTitle = false,
  tableEmptyText = undefined,
  onSort,
  handleChangeSearchParams,
}: ITableView<TRowDataType>) => {
  const [tableData, setTableData] = useState<TRowDataType[]>(rows);

  const { mutate: excuteGetMessageDetail, isLoading: isLoadingGetMessageDetail } = useGetMessageDetailByResourceId();

  const onPageChange = (page: number) => {
    handleChangeSearchParams?.({ pageNumber: page + 1 });
    dispatch && TableViewActions.changePage(dispatch)(page);
  };

  const onRowsPerPageChange = (pageSize: number) => {
    dispatch && TableViewActions.changePageSize(dispatch)(pageSize);
    handleChangeSearchParams?.({ pageSize });
  };

  const onSortChange = (sortBy: ISortInfo) => {
    onSort?.(sortBy);
    dispatch && TableViewActions.changeSort(dispatch)(sortBy);
    handleChangeSearchParams?.({
      sortKey: sortBy.field,
      sortType: sortBy.direction === 'asc' ? 'ASC' : 'DESC',
    });
  };

  const handleCheckAll = (checked: boolean) => {
    const selectedRows = checked ? [...rows] : [];
    dispatch && TableViewActions.changeSelectedRows(dispatch)(selectedRows);
  };

  const handleCheckRow = ({ row, checked }: { row?: TRowDataType; checked: boolean }) => {
    if (row) {
      let selectedRowsTemp = [];
      if (checked) {
        selectedRowsTemp = isSingleSelect ? [] : [...selectedRows];
        selectedRowsTemp.push(row);
        dispatch && TableViewActions.changeSelectedRows(dispatch)(rows);
      } else {
        selectedRowsTemp = [
          ...selectedRows.filter((currentSelectedRow) => {
            if (Array.isArray(primaryKey)) {
              let isRemove = true;

              for (const key of primaryKey) {
                if (currentSelectedRow[key] !== row[key]) {
                  isRemove = false;
                  break;
                }
              }

              return !isRemove;
            } else {
              return currentSelectedRow?.[primaryKey] !== row?.[primaryKey];
            }
          }),
        ];
      }

      dispatch && TableViewActions.changeSelectedRows(dispatch)(selectedRowsTemp);
    }
  };
  const currentStartOrder = showPaging ? Number(tableConfig?.currentPage) * Number(tableConfig?.rowsPerPage) || 0 : 0;

  const handleOpenIncludeCollapse = (rowIndex: number) => {
    if (
      levelFieldName &&
      MessageFieldFieldTypeEnum[tableData[rowIndex]?.fieldType] === MessageFieldFieldTypeEnum.INCLUDE &&
      !isLoadingGetMessageDetail
    ) {
      const currentRowLevel = +tableData[rowIndex]?.[levelFieldName];
      const nextRowLevel = +tableData[rowIndex + 1]?.[levelFieldName];

      if (
        (!nextRowLevel || (nextRowLevel && nextRowLevel <= currentRowLevel)) &&
        tableData[rowIndex]?.include &&
        tableData[rowIndex]?.include?.resourceId
      ) {
        const currentRowLevel = tableData[rowIndex]?.[levelFieldName];

        excuteGetMessageDetail(tableData[rowIndex]?.include?.resourceId, {
          onSuccess: (data) => {
            const newData = (data?.messageFields || [])?.map((item) => ({
              ...item,
              level: currentRowLevel + Number(item?.level || 1),
              isReadOnly: true,
              resourceId: String(item?.resourceId || ''),
            }));
            if (newData.length) {
              setTableData((prev) => {
                const temp = [...prev];
                temp.splice(Number(rowIndex) + 1, 0, ...(newData as unknown as TRowDataType[]));

                return temp;
              });
            }
          },
        });
      }
    }
  };

  useEffect(() => {
    setTableData(rows);
  }, [rows]);

  return (
    <Stack
      direction="column"
      width={'100%'}
    >
      <Stack
        spacing={2}
        display={isShowTableTitle || totalCountTitle ? 'flex' : 'none'}
        alignItems={'center'}
        sx={{ opacity: totalCountTitle ? 'inherit' : 0 }}
        paddingBottom={5}
      >
        <Typography variant="contentTitle">{totalCountTitle}</Typography>
        <Typography
          variant="contentTitle"
          sx={{ color: (theme) => theme.palette.blue[500] }}
        >
          {tableConfig?.totalCount || 0}
        </Typography>

        {!!totalCountHelperMessage && (
          <Tooltip
            title={totalCountHelperMessage}
            placement="right-start"
          >
            <InfoOutlined fontSize="small" />
          </Tooltip>
        )}
      </Stack>

      {actions && (
        <Box
          marginTop={isShowTableTitle || totalCountTitle ? 0 : 5}
          marginBottom={3}
        >
          <TableActionsPanel actionConfig={actions} />
        </Box>
      )}

      <TableUI<TRowDataType>
        columnOptions={columnOptions}
        rows={tableData}
        selectedRows={selectedRows}
        sortOptions={tableConfig?.sortBy}
        isSingleSelect={isSingleSelect}
        isLoading={isLoading}
        onSortChange={onSortChange}
        onRowClick={onRowClick}
        hasSelectRows={hasSelectRows}
        onClickCheckAll={handleCheckAll}
        onClickCheckRow={handleCheckRow}
        primaryKey={primaryKey}
        hiddenTooltip={hiddenTooltip}
        showOrderNumber={showOrderNumber}
        tableName={tableName}
        useClickedToSelect={useClickedToSelect}
        minHeight={minHeight}
        maxHeight={maxHeight}
        dispatch={dispatch}
        levelFieldName={levelFieldName}
        rootLevel={rootLevel}
        tableEmptyText={tableEmptyText}
        currentStartOrder={currentStartOrder}
        handleOpenIncludeCollapse={handleOpenIncludeCollapse}
      />

      {showPaging && tableConfig !== undefined && rows.length > 0 && (
        <TablePaging
          paginationOptions={tableConfig}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
        />
      )}
    </Stack>
  );
};

export default TableView;
